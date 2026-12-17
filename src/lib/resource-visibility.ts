import type { AuthContext } from "@/types";
import { prisma } from "@/lib/prisma";
import { isSuperAdmin, getAdminOrgIds } from "@/lib/auth-policy";
import { HOSTED_LOGIN_ADAPTER } from "@/lib/constants";

type VisibleCheck = (r: { id: string; organizationId: string | null; loginAdapter?: string | null }) => boolean;

/**
 * Returns a predicate saying whether the caller may see a resource listed on
 * another user's row (Users / Members pages). Super admins see everything.
 * Everyone else sees only resources of the orgs they administer, and hosted
 * apps (the portfolio) only when they are assigned to it themselves.
 */
export async function resourceVisibilityFor(auth: AuthContext): Promise<VisibleCheck> {
  if (isSuperAdmin(auth)) return () => true;

  const adminOrgIds = new Set(getAdminOrgIds(auth));
  const ownHosted = await prisma.userResourceAccess.findMany({
    where: { userId: auth.userId, resource: { loginAdapter: HOSTED_LOGIN_ADAPTER } },
    select: { resourceId: true },
  });
  const ownHostedIds = new Set(ownHosted.map((a) => a.resourceId));

  return (r) =>
    r.loginAdapter === HOSTED_LOGIN_ADAPTER
      ? ownHostedIds.has(r.id) && !!r.organizationId && adminOrgIds.has(r.organizationId)
      : !!r.organizationId && adminOrgIds.has(r.organizationId);
}

/** Drops resource assignments (and AWS policy rows) the caller may not see. */
export function filterUserAccess<
  U extends {
    resourceAccess: { resource: any; awsResource: any }[];
    awsPolicies?: { awsResource: any }[];
  },
>(user: U, visible: VisibleCheck): U {
  return {
    ...user,
    resourceAccess: user.resourceAccess.filter((ra) =>
      ra.resource ? visible(ra.resource) : ra.awsResource ? visible(ra.awsResource) : false
    ),
    ...(user.awsPolicies && {
      awsPolicies: user.awsPolicies.filter((p) => p.awsResource && visible(p.awsResource)),
    }),
  };
}
