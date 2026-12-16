import { NextRequest, NextResponse } from "next/server";
import {
  getAuthContext,
  unauthorized,
  forbidden,
  badRequest,
  serverError,
} from "@/lib/api-helpers";
import { isAdminOrAbove, isSuperAdmin } from "@/lib/auth-policy";
import { prisma } from "@/lib/prisma";
import { HOSTED_LOGIN_ADAPTER } from "@/lib/constants";

/** Shared: resolve user + resource and run org-scope checks. */
async function resolveAndAuthorize(
  auth: Awaited<ReturnType<typeof getAuthContext>>,
  email: string,
  resourceKey: string
) {
  const webResource = await prisma.resource.findUnique({ where: { resourceKey } });
  const awsResource = await prisma.awsResource.findUnique({ where: { resourceKey } });
  const resource = webResource || awsResource;
  if (!resource) return { error: `Resource not found: ${resourceKey}` };

  if (!isSuperAdmin(auth!)) {
    // Hosted apps (portfolio) and resources without an org are global:
    // only super admins may grant or revoke them.
    if (webResource?.loginAdapter === HOSTED_LOGIN_ADAPTER) {
      return { error: "Only super admins can manage access to this resource" };
    }
    const orgId = (resource as any).organizationId;
    if (!orgId) {
      return { error: "Only super admins can manage access to resources without an organization" };
    }
    if (!(auth!.organizationIds || []).includes(orgId)) {
      return { error: "You can only manage resources from your own organizations" };
    }
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: `User not found: ${email}` };

  if (!isSuperAdmin(auth!)) {
    const sharedOrgs = await prisma.userOrganization.findMany({
      where: { userId: user.id, organizationId: { in: auth!.organizationIds || [] } },
    });
    if (sharedOrgs.length === 0) {
      return { error: "You can only manage resources for team members within your organizations" };
    }
  }

  return { user, awsResource, webResource };
}

/** Mirrors the STS rules: GetFederationToken Name is 2–32 chars of [\w+=,.@-]. */
const SESSION_NAME_RE = /^[a-zA-Z0-9_+=,.@-]{2,32}$/;

/**
 * Saves per-user AWS settings. `policyArns` / `sessionName` left undefined are
 * kept as they are; an empty sessionName clears it. Returns an error message
 * or null.
 */
async function saveAwsSettings(
  userId: string,
  awsResource: { id: string; availablePolicyArns: string[] },
  policyArns: unknown,
  sessionName: unknown
): Promise<string | null> {
  const data: { policyArns?: string[]; sessionName?: string | null } = {};

  if (policyArns !== undefined) {
    if (!Array.isArray(policyArns) || policyArns.some((a) => typeof a !== "string")) {
      return "policyArns must be an array of strings";
    }
    // Only ARNs the resource offers may be assigned (an empty offer list
    // means nothing can be assigned, not anything).
    const available = awsResource.availablePolicyArns || [];
    const invalid = policyArns.filter((arn: string) => !available.includes(arn));
    if (invalid.length > 0) {
      return `Invalid policy ARNs not in available list: ${invalid.join(", ")}`;
    }
    data.policyArns = policyArns;
  }

  if (sessionName !== undefined) {
    const name = typeof sessionName === "string" ? sessionName.trim() : "";
    if (name && !SESSION_NAME_RE.test(name)) {
      return "Session name must be 2–32 characters: letters, digits and + = , . @ _ -";
    }
    data.sessionName = name || null;
  }

  await prisma.userAwsPolicy.upsert({
    where: { userId_awsResourceId: { userId, awsResourceId: awsResource.id } },
    update: data,
    create: { userId, awsResourceId: awsResource.id, policyArns: data.policyArns ?? [], sessionName: data.sessionName ?? null },
  });
  return null;
}

/**
 * POST /api/admin/users/assign
 * Assign a resource to a user, optionally with AWS session policies.
 */
export async function POST(req: NextRequest) {
  try {
    const auth = await getAuthContext(req);
    if (!auth) return unauthorized();
    if (!isAdminOrAbove(auth)) return forbidden();

    const data = await req.json();
    const { email, resourceKey, policyArns, sessionName } = data;
    if (!email || !resourceKey) return badRequest("Missing required fields (email, resourceKey)");

    const resolved = await resolveAndAuthorize(auth, email, resourceKey);
    if (resolved.error) return badRequest(resolved.error);
    const { user, awsResource, webResource } = resolved;

    // Grant access via UserResourceAccess join table
    if (webResource) {
      await prisma.userResourceAccess.upsert({
        where: { userId_resourceId: { userId: user!.id, resourceId: webResource.id } },
        update: {},
        create: { userId: user!.id, resourceId: webResource.id },
      });
    } else if (awsResource) {
      await prisma.userResourceAccess.upsert({
        where: { userId_awsResourceId: { userId: user!.id, awsResourceId: awsResource.id } },
        update: {},
        create: { userId: user!.id, awsResourceId: awsResource.id },
      });
    }

    // Upsert AWS session policies and/or session name — each is saved on its
    // own, so a session name given without policies is no longer dropped.
    if (awsResource && (Array.isArray(policyArns) || sessionName !== undefined)) {
      const err = await saveAwsSettings(user!.id, awsResource, policyArns, sessionName);
      if (err) return badRequest(err);
    }

    return NextResponse.json({
      message: awsResource
        ? `Resource assigned with ${(policyArns || []).length} session policy(ies)`
        : "Resource assigned successfully",
    });
  } catch (err) {
    return serverError(err);
  }
}

/**
 * PATCH /api/admin/users/assign
 * Update AWS session policies for an already-assigned resource.
 * Body: { email, resourceKey, policyArns: string[] }
 */
export async function PATCH(req: NextRequest) {
  try {
    const auth = await getAuthContext(req);
    if (!auth) return unauthorized();
    if (!isAdminOrAbove(auth)) return forbidden();

    const data = await req.json();
    const { email, resourceKey, policyArns, sessionName } = data;
    if (!email || !resourceKey || (!Array.isArray(policyArns) && sessionName === undefined)) {
      return badRequest("Missing required fields (email, resourceKey, and policyArns or sessionName)");
    }

    const resolved = await resolveAndAuthorize(auth, email, resourceKey);
    if (resolved.error) return badRequest(resolved.error);
    const { user, awsResource } = resolved;

    if (!awsResource) return badRequest("Policy updates are only applicable to AWS resources");

    const access = await prisma.userResourceAccess.findUnique({
      where: { userId_awsResourceId: { userId: user!.id, awsResourceId: awsResource.id } },
    });
    if (!access) return badRequest(`User does not have access to resource: ${resourceKey}`);

    const err = await saveAwsSettings(user!.id, awsResource, policyArns, sessionName);
    if (err) return badRequest(err);

    return NextResponse.json({ message: `Updated AWS access settings for ${email}` });
  } catch (err) {
    return serverError(err);
  }
}

/**
 * DELETE /api/admin/users/assign
 * Remove a resource from a user (revoke access + delete AWS policy record).
 * Body: { email, resourceKey }
 */
export async function DELETE(req: NextRequest) {
  try {
    const auth = await getAuthContext(req);
    if (!auth) return unauthorized();
    if (!isAdminOrAbove(auth)) return forbidden();

    const data = await req.json();
    const { email, resourceKey } = data;
    if (!email || !resourceKey) return badRequest("Missing required fields (email, resourceKey)");

    const resolved = await resolveAndAuthorize(auth, email, resourceKey);
    if (resolved.error) return badRequest(resolved.error);
    const { user, awsResource, webResource } = resolved;

    // Remove from UserResourceAccess join table
    if (webResource) {
      await prisma.userResourceAccess.deleteMany({
        where: { userId: user!.id, resourceId: webResource.id },
      });
    }
    if (awsResource) {
      await prisma.userResourceAccess.deleteMany({
        where: { userId: user!.id, awsResourceId: awsResource.id },
      });
      // Delete AWS session policy record if exists
      await prisma.userAwsPolicy.deleteMany({
        where: { userId: user!.id, awsResourceId: awsResource.id },
      });
    }

    return NextResponse.json({ message: `Access to "${resourceKey}" revoked from ${email}` });
  } catch (err) {
    return serverError(err);
  }
}
