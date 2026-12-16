"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  Stack,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  Alert,
  Divider,
  IconButton,
  Chip,
  Switch,
  alpha,
  useTheme,
  InputAdornment,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  ListItemText,
  Checkbox,
  Collapse,
  TablePagination,
  Autocomplete,
} from "@mui/material";
import { useApp } from "@/lib/app-context";
import AdminResourcesList from "@/components/AdminResourcesList";
import CredentialVaultPanel from "@/components/CredentialVaultPanel";
import TwoFactorVaultPanel from "@/components/TwoFactorVaultPanel";
import {
  ShieldCheck,
  Database,
  KeyRound,
  AlertCircle,
  Eye,
  Rocket,
  Users,
  Combine,
  Plus,
  Trash2,
  Lock,
  Globe,
  Server,
  Fingerprint,
  Building2,
  UserPlus,
  Settings2,
  X,
  ClipboardList,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Search,
  ShieldEllipsis,
  Copy,
  Send,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import VaultRequestsPanel from "@/components/VaultRequestsPanel";

// All managed policies that can be assigned to AWS resources.
// Must stay in sync with MANAGED_POLICY_INLINE_MAP in aws-federation.service.ts.
// const ALL_KNOWN_POLICY_ARNS: { arn: string; label: string; group: string }[] = [
//   // Full access
//   { arn: "arn:aws:iam::aws:policy/AdministratorAccess",     label: "AdministratorAccess",     group: "Full Access" },
//   { arn: "arn:aws:iam::aws:policy/PowerUserAccess",         label: "PowerUserAccess",         group: "Full Access" },
//   // Read-only / audit
//   { arn: "arn:aws:iam::aws:policy/ReadOnlyAccess",          label: "ReadOnlyAccess",          group: "Read-Only / Audit" },
//   { arn: "arn:aws:iam::aws:policy/ViewOnlyAccess",          label: "ViewOnlyAccess",          group: "Read-Only / Audit" },
//   { arn: "arn:aws:iam::aws:policy/SecurityAudit",           label: "SecurityAudit",           group: "Read-Only / Audit" },
//   // S3
//   { arn: "arn:aws:iam::aws:policy/AmazonS3FullAccess",      label: "AmazonS3FullAccess",      group: "S3" },
//   { arn: "arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess",  label: "AmazonS3ReadOnlyAccess",  group: "S3" },
//   // EC2
//   { arn: "arn:aws:iam::aws:policy/AmazonEC2FullAccess",     label: "AmazonEC2FullAccess",     group: "EC2" },
//   { arn: "arn:aws:iam::aws:policy/AmazonEC2ReadOnlyAccess", label: "AmazonEC2ReadOnlyAccess", group: "EC2" },
//   // RDS
//   { arn: "arn:aws:iam::aws:policy/AmazonRDSFullAccess",     label: "AmazonRDSFullAccess",     group: "RDS" },
//   // Lambda
//   { arn: "arn:aws:iam::aws:policy/AWSLambda_FullAccess",    label: "AWSLambda_FullAccess",    group: "Lambda" },
//   // DynamoDB
//   { arn: "arn:aws:iam::aws:policy/AmazonDynamoDBFullAccess",label: "AmazonDynamoDBFullAccess",group: "DynamoDB" },
//   // Job functions
//   { arn: "arn:aws:iam::aws:policy/job-function/Billing",                 label: "Billing",                 group: "Job Functions" },
//   { arn: "arn:aws:iam::aws:policy/job-function/DatabaseAdministrator",   label: "DatabaseAdministrator",   group: "Job Functions" },
//   { arn: "arn:aws:iam::aws:policy/job-function/DataScientistAccess",     label: "DataScientistAccess",     group: "Job Functions" },
//   { arn: "arn:aws:iam::aws:policy/job-function/NetworkAdministrator",    label: "NetworkAdministrator",    group: "Job Functions" },
//   { arn: "arn:aws:iam::aws:policy/job-function/SupportUser",             label: "SupportUser",             group: "Job Functions" },
//   { arn: "arn:aws:iam::aws:policy/job-function/SystemAdministrator",     label: "SystemAdministrator",     group: "Job Functions" },
//   // SSO / service-linked
//   { arn: "arn:aws:iam::aws:policy/aws-service-role/AWSSSOMemberAccountAdministrator", label: "AWSSSOMemberAccountAdministrator", group: "SSO" },
//   { arn: "arn:aws:iam::aws:policy/aws-service-role/AWSSSODirectoryAdministrator",     label: "AWSSSODirectoryAdministrator",     group: "SSO" },
//   { arn: "arn:aws:iam::aws:policy/aws-service-role/AWSSSOReadOnly",                   label: "AWSSSOReadOnly",                   group: "SSO" },
// ];

const ALL_KNOWN_POLICY_ARNS: { arn: string; label: string; group: string }[] = [
  // Full access
  { arn: "arn:aws:iam::aws:policy/AdministratorAccess", label: "AdministratorAccess", group: "Full Access" },
  { arn: "arn:aws:iam::aws:policy/PowerUserAccess", label: "PowerUserAccess", group: "Full Access" },

  // Read-only / audit
  { arn: "arn:aws:iam::aws:policy/ReadOnlyAccess", label: "ReadOnlyAccess", group: "Read-Only / Audit" },
  { arn: "arn:aws:iam::aws:policy/ViewOnlyAccess", label: "ViewOnlyAccess", group: "Read-Only / Audit" },
  { arn: "arn:aws:iam::aws:policy/SecurityAudit", label: "SecurityAudit", group: "Read-Only / Audit" },

  // IAM
  { arn: "arn:aws:iam::aws:policy/IAMFullAccess", label: "IAMFullAccess", group: "IAM" },
  { arn: "arn:aws:iam::aws:policy/IAMReadOnlyAccess", label: "IAMReadOnlyAccess", group: "IAM" },
  { arn: "arn:aws:iam::aws:policy/IAMUserChangePassword", label: "IAMUserChangePassword", group: "IAM" },

  // S3
  { arn: "arn:aws:iam::aws:policy/AmazonS3FullAccess", label: "AmazonS3FullAccess", group: "S3" },
  { arn: "arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess", label: "AmazonS3ReadOnlyAccess", group: "S3" },

  // EC2 / VPC / NAT / Load Balancing / Auto Scaling
  { arn: "arn:aws:iam::aws:policy/AmazonEC2FullAccess", label: "AmazonEC2FullAccess", group: "EC2" },
  { arn: "arn:aws:iam::aws:policy/AmazonEC2ReadOnlyAccess", label: "AmazonEC2ReadOnlyAccess", group: "EC2" },
  { arn: "custom:aws:policy/NATGatewayFullAccess", label: "NATGatewayFullAccess", group: "Networking" },
  { arn: "custom:aws:policy/VPCFullAccess", label: "VPCFullAccess", group: "Networking" },
  { arn: "arn:aws:iam::aws:policy/ElasticLoadBalancingFullAccess", label: "ElasticLoadBalancingFullAccess", group: "Load Balancing" },
  { arn: "arn:aws:iam::aws:policy/ElasticLoadBalancingReadOnly", label: "ElasticLoadBalancingReadOnly", group: "Load Balancing" },
  { arn: "arn:aws:iam::aws:policy/AutoScalingFullAccess", label: "AutoScalingFullAccess", group: "Auto Scaling" },
  { arn: "arn:aws:iam::aws:policy/AutoScalingReadOnlyAccess", label: "AutoScalingReadOnlyAccess", group: "Auto Scaling" },

  // EKS
  { arn: "arn:aws:iam::aws:policy/AmazonEKSClusterPolicy", label: "AmazonEKSClusterPolicy", group: "EKS" },
  { arn: "arn:aws:iam::aws:policy/AmazonEKSWorkerNodePolicy", label: "AmazonEKSWorkerNodePolicy", group: "EKS" },
  { arn: "arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy", label: "AmazonEKS_CNI_Policy", group: "EKS" },
  { arn: "arn:aws:iam::aws:policy/AmazonEKSServicePolicy", label: "AmazonEKSServicePolicy", group: "EKS" },

  // ECS / ECR
  { arn: "arn:aws:iam::aws:policy/AmazonECS_FullAccess", label: "AmazonECS_FullAccess", group: "ECS" },
  { arn: "arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryFullAccess", label: "AmazonEC2ContainerRegistryFullAccess", group: "ECR" },
  { arn: "arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly", label: "AmazonEC2ContainerRegistryReadOnly", group: "ECR" },
  { arn: "arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryPowerUser", label: "AmazonEC2ContainerRegistryPowerUser", group: "ECR" },

  // RDS / Aurora
  { arn: "arn:aws:iam::aws:policy/AmazonRDSFullAccess", label: "AmazonRDSFullAccess", group: "RDS" },
  { arn: "arn:aws:iam::aws:policy/AmazonRDSReadOnlyAccess", label: "AmazonRDSReadOnlyAccess", group: "RDS" },

  // Lambda
  { arn: "arn:aws:iam::aws:policy/AWSLambda_FullAccess", label: "AWSLambda_FullAccess", group: "Lambda" },
  { arn: "arn:aws:iam::aws:policy/AWSLambda_ReadOnlyAccess", label: "AWSLambda_ReadOnlyAccess", group: "Lambda" },

  // DynamoDB
  { arn: "arn:aws:iam::aws:policy/AmazonDynamoDBFullAccess", label: "AmazonDynamoDBFullAccess", group: "DynamoDB" },
  { arn: "arn:aws:iam::aws:policy/AmazonDynamoDBReadOnlyAccess", label: "AmazonDynamoDBReadOnlyAccess", group: "DynamoDB" },

  // CloudWatch / Logs
  { arn: "arn:aws:iam::aws:policy/CloudWatchFullAccess", label: "CloudWatchFullAccess", group: "CloudWatch" },
  { arn: "arn:aws:iam::aws:policy/CloudWatchReadOnlyAccess", label: "CloudWatchReadOnlyAccess", group: "CloudWatch" },
  { arn: "arn:aws:iam::aws:policy/CloudWatchLogsFullAccess", label: "CloudWatchLogsFullAccess", group: "CloudWatch Logs" },
  { arn: "arn:aws:iam::aws:policy/CloudWatchLogsReadOnlyAccess", label: "CloudWatchLogsReadOnlyAccess", group: "CloudWatch Logs" },

  // CloudTrail
  { arn: "arn:aws:iam::aws:policy/AWSCloudTrail_FullAccess", label: "AWSCloudTrail_FullAccess", group: "CloudTrail" },
  { arn: "arn:aws:iam::aws:policy/AWSCloudTrail_ReadOnlyAccess", label: "AWSCloudTrail_ReadOnlyAccess", group: "CloudTrail" },

  // Route53
  { arn: "arn:aws:iam::aws:policy/AmazonRoute53FullAccess", label: "AmazonRoute53FullAccess", group: "Route53" },
  { arn: "arn:aws:iam::aws:policy/AmazonRoute53ReadOnlyAccess", label: "AmazonRoute53ReadOnlyAccess", group: "Route53" },

  // CloudFront
  { arn: "arn:aws:iam::aws:policy/CloudFrontFullAccess", label: "CloudFrontFullAccess", group: "CloudFront" },
  { arn: "arn:aws:iam::aws:policy/CloudFrontReadOnlyAccess", label: "CloudFrontReadOnlyAccess", group: "CloudFront" },

  // API Gateway
  { arn: "arn:aws:iam::aws:policy/AmazonAPIGatewayAdministrator", label: "AmazonAPIGatewayAdministrator", group: "API Gateway" },
  { arn: "arn:aws:iam::aws:policy/AmazonAPIGatewayInvokeFullAccess", label: "AmazonAPIGatewayInvokeFullAccess", group: "API Gateway" },
  { arn: "arn:aws:iam::aws:policy/AmazonAPIGatewayPushToCloudWatchLogs", label: "AmazonAPIGatewayPushToCloudWatchLogs", group: "API Gateway" },

  // SQS / SNS
  { arn: "arn:aws:iam::aws:policy/AmazonSQSFullAccess", label: "AmazonSQSFullAccess", group: "SQS" },
  { arn: "arn:aws:iam::aws:policy/AmazonSQSReadOnlyAccess", label: "AmazonSQSReadOnlyAccess", group: "SQS" },
  { arn: "arn:aws:iam::aws:policy/AmazonSNSFullAccess", label: "AmazonSNSFullAccess", group: "SNS" },
  { arn: "arn:aws:iam::aws:policy/AmazonSNSReadOnlyAccess", label: "AmazonSNSReadOnlyAccess", group: "SNS" },

  // SSM / Secrets Manager / KMS / ACM
  { arn: "arn:aws:iam::aws:policy/AmazonSSMFullAccess", label: "AmazonSSMFullAccess", group: "SSM" },
  { arn: "arn:aws:iam::aws:policy/AmazonSSMReadOnlyAccess", label: "AmazonSSMReadOnlyAccess", group: "SSM" },
  { arn: "arn:aws:iam::aws:policy/SecretsManagerReadWrite", label: "SecretsManagerReadWrite", group: "Secrets Manager" },
  { arn: "arn:aws:iam::aws:policy/AWSKeyManagementServicePowerUser", label: "AWSKeyManagementServicePowerUser", group: "KMS" },
  { arn: "arn:aws:iam::aws:policy/AWSCertificateManagerFullAccess", label: "AWSCertificateManagerFullAccess", group: "ACM" },
  { arn: "arn:aws:iam::aws:policy/AWSCertificateManagerReadOnly", label: "AWSCertificateManagerReadOnly", group: "ACM" },

  // CloudFormation
  { arn: "arn:aws:iam::aws:policy/AWSCloudFormationFullAccess", label: "AWSCloudFormationFullAccess", group: "CloudFormation" },
  { arn: "arn:aws:iam::aws:policy/AWSCloudFormationReadOnlyAccess", label: "AWSCloudFormationReadOnlyAccess", group: "CloudFormation" },

  // Elastic Beanstalk
  { arn: "arn:aws:iam::aws:policy/AWSElasticBeanstalkFullAccess", label: "AWSElasticBeanstalkFullAccess", group: "Elastic Beanstalk" },
  { arn: "arn:aws:iam::aws:policy/AWSElasticBeanstalkReadOnly", label: "AWSElasticBeanstalkReadOnly", group: "Elastic Beanstalk" },

  // ElastiCache
  { arn: "arn:aws:iam::aws:policy/AmazonElastiCacheFullAccess", label: "AmazonElastiCacheFullAccess", group: "ElastiCache" },
  { arn: "arn:aws:iam::aws:policy/AmazonElastiCacheReadOnlyAccess", label: "AmazonElastiCacheReadOnlyAccess", group: "ElastiCache" },

  // Redshift
  { arn: "arn:aws:iam::aws:policy/AmazonRedshiftFullAccess", label: "AmazonRedshiftFullAccess", group: "Redshift" },
  { arn: "arn:aws:iam::aws:policy/AmazonRedshiftReadOnlyAccess", label: "AmazonRedshiftReadOnlyAccess", group: "Redshift" },

  // Glue / Athena
  { arn: "arn:aws:iam::aws:policy/AWSGlueConsoleFullAccess", label: "AWSGlueConsoleFullAccess", group: "Glue" },
  { arn: "arn:aws:iam::aws:policy/AmazonAthenaFullAccess", label: "AmazonAthenaFullAccess", group: "Athena" },

  // SageMaker
  { arn: "arn:aws:iam::aws:policy/AmazonSageMakerFullAccess", label: "AmazonSageMakerFullAccess", group: "SageMaker" },
  { arn: "arn:aws:iam::aws:policy/AmazonSageMakerReadOnly", label: "AmazonSageMakerReadOnly", group: "SageMaker" },

  // Cognito
  { arn: "arn:aws:iam::aws:policy/AmazonCognitoPowerUser", label: "AmazonCognitoPowerUser", group: "Cognito" },
  { arn: "arn:aws:iam::aws:policy/AmazonCognitoReadOnly", label: "AmazonCognitoReadOnly", group: "Cognito" },

  // SES
  { arn: "arn:aws:iam::aws:policy/AmazonSESFullAccess", label: "AmazonSESFullAccess", group: "SES" },
  { arn: "arn:aws:iam::aws:policy/AmazonSESReadOnlyAccess", label: "AmazonSESReadOnlyAccess", group: "SES" },

  // Organizations
  { arn: "arn:aws:iam::aws:policy/AWSOrganizationsFullAccess", label: "AWSOrganizationsFullAccess", group: "Organizations" },
  { arn: "arn:aws:iam::aws:policy/AWSOrganizationsReadOnlyAccess", label: "AWSOrganizationsReadOnlyAccess", group: "Organizations" },

  // Job functions
  { arn: "arn:aws:iam::aws:policy/job-function/Billing", label: "Billing", group: "Job Functions" },
  { arn: "arn:aws:iam::aws:policy/job-function/DatabaseAdministrator", label: "DatabaseAdministrator", group: "Job Functions" },
  { arn: "arn:aws:iam::aws:policy/job-function/DataScientistAccess", label: "DataScientistAccess", group: "Job Functions" },
  { arn: "arn:aws:iam::aws:policy/job-function/NetworkAdministrator", label: "NetworkAdministrator", group: "Job Functions" },
  { arn: "arn:aws:iam::aws:policy/job-function/SupportUser", label: "SupportUser", group: "Job Functions" },
  { arn: "arn:aws:iam::aws:policy/job-function/SystemAdministrator", label: "SystemAdministrator", group: "Job Functions" },

  // SSO / service-linked
  { arn: "arn:aws:iam::aws:policy/aws-service-role/AWSSSOMemberAccountAdministrator", label: "AWSSSOMemberAccountAdministrator", group: "SSO" },
  { arn: "arn:aws:iam::aws:policy/aws-service-role/AWSSSODirectoryAdministrator", label: "AWSSSODirectoryAdministrator", group: "SSO" },
  { arn: "arn:aws:iam::aws:policy/aws-service-role/AWSSSOReadOnly", label: "AWSSSOReadOnly", group: "SSO" },
];

interface AdminActionProps {
  onSuccess: (message: string) => void;
  onError: (error: string) => void;
}

function AppForm({ onSuccess, onError, initialData, onCancelEdit }: AdminActionProps & { initialData?: any; onCancelEdit?: () => void }) {
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [existingApps, setExistingApps] = useState<any[]>([]);
  const [copySourceKey, setCopySourceKey] = useState<string>("");
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    appHost: initialData?.appHost || "",
    apiHost: initialData?.apiHost || "",
    loginUrl: initialData?.loginUrl || "",
    loginAdapter: initialData?.loginAdapter || "json_login",
    tokenExtractionPath: initialData?.tokenExtractionPath || "",
    tokenValidationPath: initialData?.tokenValidationPath || "",
    magicLinkExtractionPath: (initialData as any)?.magicLinkExtractionPath || "",
    loginPayloadTemplate: (initialData as any)?.loginPayloadTemplate || "",
    usernameField: initialData?.usernameField || "",
    passwordField: initialData?.passwordField || "",
    environment: initialData?.environment || "production",
    description: initialData?.description || "",
    organizationId: initialData?.organizationId || "",
    managedUsername: "",
    managedPassword: "",
  });

  const keyPreview = formData.name
    ? formData.name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 40) + "-****"
    : "";

  useEffect(() => {
    fetch("/api/admin/organizations").then(r => r.json()).then(setOrganizations).catch(console.error);
  }, []);

  useEffect(() => {
    if (!initialData) {
      fetch("/api/admin/apps").then(r => r.json()).then(setExistingApps).catch(console.error);
    }
  }, [initialData]);

  const handleCopyFromApp = (resourceKey: string) => {
    const resource = existingApps.find(a => a.resourceKey === resourceKey);
    if (!resource) { setCopySourceKey(""); return; }
    setCopySourceKey(resourceKey);
    setFormData(prev => ({
      ...prev,
      name: resource.name || "",
      appHost: resource.appHost || "",
      apiHost: resource.apiHost || "",
      loginUrl: resource.loginUrl || "",
      loginAdapter: resource.loginAdapter || "json_login",
      tokenExtractionPath: resource.tokenExtractionPath || "",
      tokenValidationPath: resource.tokenValidationPath || "",
      magicLinkExtractionPath: resource.magicLinkExtractionPath || "",
      loginPayloadTemplate: resource.loginPayloadTemplate || "",
      usernameField: resource.usernameField || "",
      passwordField: resource.passwordField || "",
      environment: resource.environment || "production",
      description: resource.description || "",
      organizationId: resource.organizationId || prev.organizationId,
      // managedUsername and managedPassword intentionally excluded
    }));
  };

  useEffect(() => {
    const fetchCredentials = async () => {
      const secretRef = initialData?.accounts?.[0]?.vaultPath || `secret/apps/${initialData?.resourceKey}/admin`;
      if (!secretRef || !initialData) return;

      try {
        const res = await fetch(`/api/admin/secrets?secretRef=${encodeURIComponent(secretRef)}&kind=web_basic_credentials`);
        if (res.ok) {
          const secret = await res.json();
          setFormData(prev => ({
            ...prev,
            managedUsername: secret.payload?.username || "",
            managedPassword: secret.payload?.password || "",
          }));
        }
      } catch (err) {
        console.error("Failed to fetch app credentials:", err);
      }
    };

    fetchCredentials();
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const isEdit = !!initialData;
      const res = await fetch("/api/admin/apps", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { id: initialData.id, ...formData } : formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Failed to ${isEdit ? "update" : "create"} app`);

      // Save vaulted credentials if provided
      if (formData.managedUsername || formData.managedPassword) {
        const resourceKey = data.resourceKey;
        const secretRef = `secret/apps/${resourceKey}/admin`;
        await fetch("/api/admin/secrets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            secretRef,
            kind: "web_basic_credentials",
            payload: {
              username: formData.managedUsername,
              password: formData.managedPassword,
            },
            metadata: {
              resourceKey,
              label: `${formData.name} Admin`
            }
          }),
        });
      }

      onSuccess(`App "${data.name}" ${isEdit ? "updated" : "created"} successfully!`);

      if (!isEdit) {
        setFormData({
          name: "",
          appHost: "",
          apiHost: "",
          loginUrl: "",
          loginAdapter: "json_login",
          tokenExtractionPath: "",
          tokenValidationPath: "",
          magicLinkExtractionPath: "",
          loginPayloadTemplate: "",
          usernameField: "",
          passwordField: "",
          environment: "production",
          description: "",
          organizationId: "",
          managedUsername: "",
          managedPassword: "",
        });
      } else if (onCancelEdit) {
        onCancelEdit();
      }
    } catch (err: any) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const appCopyOptions = formData.organizationId
    ? existingApps.filter(a => a.organizationId === formData.organizationId)
    : existingApps;

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Grid container spacing={4}>
        {!initialData && existingApps.length > 0 && (
          <Grid size={12}>
            <Box sx={{ p: 3, borderRadius: 3, border: `1px dashed ${alpha(theme.palette.primary.main, 0.35)}`, bgcolor: alpha(theme.palette.primary.main, 0.03), mb: 1 }}>
              <Typography variant="caption" sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1, fontWeight: 800, color: 'primary.main', letterSpacing: '0.08em' }}>
                <Copy size={13} /> COPY CONFIGURATION FROM EXISTING RESOURCE
              </Typography>
              <FormControl fullWidth size="small">
                <Select value={copySourceKey} onChange={(e) => handleCopyFromApp(e.target.value)} displayEmpty>
                  <MenuItem value=""><em>Select a resource to copy from{formData.organizationId ? " (filtered to selected org)" : ""}…</em></MenuItem>
                  {appCopyOptions.map((a: any) => (
                    <MenuItem key={a.resourceKey} value={a.resourceKey}>
                      {a.name}
                      <Typography component="span" variant="caption" sx={{ ml: 1, color: 'text.secondary', fontFamily: 'monospace' }}>({a.resourceKey})</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {copySourceKey && (
                <Typography variant="caption" sx={{ mt: 1, display: 'block', color: 'text.secondary' }}>
                  Configuration copied — broker credentials are excluded and must be filled in separately below.
                </Typography>
              )}
            </Box>
          </Grid>
        )}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>APP NAME</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="e.g. Jenkins Master"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>RESOURCE KEY</Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={initialData ? initialData.resourceKey : keyPreview}
            disabled
            placeholder="Auto-generated from app name"
            helperText={initialData ? "Immutable — set at creation" : "Auto-generated when saved"}
            InputProps={{ sx: { fontFamily: 'monospace', color: 'text.secondary' } }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>ORGANIZATION</Typography>
          <FormControl fullWidth>
            <Select
              value={formData.organizationId}
              onChange={(e) => setFormData({ ...formData, organizationId: e.target.value })}
              displayEmpty
            >
              <MenuItem value=""><em>Unassigned</em></MenuItem>
              {organizations.map((org: any) => (
                <MenuItem key={org.id} value={org.id}>{org.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={12}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>APP HOST URL</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="https://jenkins.company.com"
            value={formData.appHost}
            onChange={(e) => setFormData({ ...formData, appHost: e.target.value })}
            required
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>LOGIN URL</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="https://jenkins.company.com/login"
            value={formData.loginUrl}
            onChange={(e) => setFormData({ ...formData, loginUrl: e.target.value })}
            required
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>ADAPTER STRATEGY</Typography>
          <FormControl fullWidth>
            <Select
              value={formData.loginAdapter}
              onChange={(e) => setFormData({ ...formData, loginAdapter: e.target.value })}
            >
              <MenuItem value="json_login">JSON API Request</MenuItem>
              <MenuItem value="form_login_basic">Legacy Basic Form</MenuItem>
              <MenuItem value="form_login_csrf">Form with CSRF Mitigation</MenuItem>
              <MenuItem value="magic_link">Magic Link (direct redirect)</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>USERNAME PAYLOAD KEY</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="e.g. email or username"
            value={formData.usernameField}
            onChange={(e) => setFormData({ ...formData, usernameField: e.target.value })}
            helperText={formData.loginPayloadTemplate ? "Overridden by payload template below" : undefined}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>PASSWORD PAYLOAD KEY</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="e.g. password"
            value={formData.passwordField}
            onChange={(e) => setFormData({ ...formData, passwordField: e.target.value })}
            helperText={formData.loginPayloadTemplate ? "Overridden by payload template below" : undefined}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>

        {/* Login Payload Template — shown for json_login and magic_link */}
        {(formData.loginAdapter === "json_login" || formData.loginAdapter === "magic_link") && (
          <Grid size={12}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>LOGIN PAYLOAD TEMPLATE</Typography>
            <TextField
              fullWidth
              multiline
              minRows={4}
              maxRows={12}
              variant="outlined"
              placeholder={JSON.stringify({
                user_params: {
                  email: "{{email}}",
                  password: "{{password}}",
                  external_login_url: true
                }
              }, null, 2)}
              value={formData.loginPayloadTemplate}
              onChange={(e) => setFormData({ ...formData, loginPayloadTemplate: e.target.value })}
              helperText={
                formData.loginPayloadTemplate
                  ? (() => { try { JSON.parse(formData.loginPayloadTemplate); return "✓ Valid JSON"; } catch { return "⚠ Invalid JSON — fix before saving"; } })()
                  : "Optional. Leave blank to send a flat {email, password} body. Use {{email}} and {{password}} as placeholders anywhere in the JSON."
              }
              error={!!formData.loginPayloadTemplate && (() => { try { JSON.parse(formData.loginPayloadTemplate); return false; } catch { return true; } })()}
              sx={{
                '& .MuiInputBase-input': { fontFamily: 'monospace', fontSize: '0.8rem' },
              }}
            />
          </Grid>
        )}

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>TOKEN EXTRACTION PATH</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="e.g. info.token"
            value={formData.tokenExtractionPath}
            onChange={(e) => setFormData({ ...formData, tokenExtractionPath: e.target.value })}
            disabled={formData.loginAdapter !== "json_login"}
            helperText={formData.loginAdapter === "magic_link" ? "Not used for magic_link adapter" : undefined}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>VALIDATION ENDPOINT</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="e.g. /auth/validate"
            value={formData.tokenValidationPath}
            onChange={(e) => setFormData({ ...formData, tokenValidationPath: e.target.value })}
            disabled={formData.loginAdapter === "magic_link"}
            helperText={formData.loginAdapter === "magic_link" ? "Not used for magic_link adapter" : undefined}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>

        {/* Magic Link extraction path — only shown when magic_link adapter is selected */}
        {formData.loginAdapter === "magic_link" && (
          <Grid size={12}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>MAGIC LINK URL PATH</Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder='e.g. data.url  or  link  or  redirectUrl'
              value={formData.magicLinkExtractionPath}
              onChange={(e) => setFormData({ ...formData, magicLinkExtractionPath: e.target.value })}
              helperText="JSON dot-path to the redirect URL in the login response (leave blank to auto-detect common field names)."
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}

        {/* Managed Credentials Section */}
        <Grid size={12}>
          <Divider sx={{ my: 4 }}>
            <Chip
              icon={<Lock size={14} />}
              label="VAULTED CREDENTIALS"
              sx={{ fontWeight: 800, fontSize: '0.65rem', letterSpacing: '0.05em' }}
            />
          </Divider>
          <Alert icon={<ShieldCheck size={20} />} severity="info" sx={{ mb: 4, borderRadius: 3, bgcolor: alpha(theme.palette.primary.main, 0.05), border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}` }}>
            <Typography variant="caption" sx={{ fontWeight: 600, color: 'primary.light' }}>
              These credentials are encrypted at rest using AES-256-GCM. They are used by the broker to authenticate with the upstream application.
            </Typography>
          </Alert>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>BROKER USERNAME</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="svc-broker@company.com"
            value={formData.managedUsername}
            onChange={(e) => setFormData({ ...formData, managedUsername: e.target.value })}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>BROKER PASSWORD</Typography>
          <TextField
            fullWidth
            type="password"
            variant="outlined"
            placeholder="••••••••••••"
            value={formData.managedPassword}
            onChange={(e) => setFormData({ ...formData, managedPassword: e.target.value })}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>

        <Grid size={12}>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ flex: 1, h: 56, fontWeight: 800 }}
              startIcon={loading ? <CircularProgress size={20} /> : <Rocket size={20} />}
            >
              {initialData ? "Apply Changes" : "Provision Connectivity"}
            </Button>
            {onCancelEdit && (
              <Button
                variant="outlined"
                size="large"
                onClick={onCancelEdit}
                sx={{ px: 4, borderRadius: 3, fontWeight: 700 }}
              >
                Cancel
              </Button>
            )}
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

function AwsResourceForm({ onSuccess, onError, initialData, onCancelEdit }: AdminActionProps & { initialData?: any; onCancelEdit?: () => void }) {
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [existingAwsResources, setExistingAwsResources] = useState<any[]>([]);
  const [copySourceKey, setCopySourceKey] = useState<string>("");
  const [detectingPolicies, setDetectingPolicies] = useState(false);
  const [detectedPolicies, setDetectedPolicies] = useState<string[] | null>(null);
  const [detectedCallerArn, setDetectedCallerArn] = useState<string | null>(null);
  const [detectedAuthType, setDetectedAuthType] = useState<string | null>(null);
  const [detectedSsoInfo, setDetectedSsoInfo] = useState<{ permissionSetName: string; hasInlinePolicy: boolean } | null>(null);
  const [ssoWizardOpen, setSsoWizardOpen] = useState(false);
  const [ssoWizardStep, setSsoWizardStep] = useState<"idle" | "loading" | "ready" | "polling" | "success" | "expired" | "error">("idle");
  const [ssoWizardData, setSsoWizardData] = useState<{ verificationUri: string; verificationUriComplete: string; userCode: string; expiresIn: number } | null>(null);
  const [ssoWizardError, setSsoWizardError] = useState<string | null>(null);
  const [ssoConnected, setSsoConnected] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    awsAccountId: initialData?.awsAccountId || "",
    roleArn: initialData?.roleArn || "",
    region: initialData?.region || "us-east-1",
    destination: initialData?.destination || "https://console.aws.amazon.com/",
    issuer: initialData?.issuer || "internal-broker",
    sessionDurationSeconds: initialData?.sessionDurationSeconds || 3600,
    externalId: initialData?.externalId || "",
    stsStrategy: initialData?.stsStrategy || "federation_token",
    ssoStartUrl: (initialData as any)?.ssoStartUrl || "",
    ssoPermissionSetName: (initialData as any)?.ssoPermissionSetName || "",
    ssoRegion: (initialData as any)?.ssoRegion || "",
    environment: initialData?.environment || "production",
    description: initialData?.description || "",
    organizationId: initialData?.organizationId || "",
    availablePolicyArns: (initialData?.availablePolicyArns || []) as string[],
    sessionName: initialData?.sessionName || "",
    accessKeyId: "",
    secretAccessKey: "",
    sessionToken: "",
  });

  useEffect(() => {
    fetch("/api/admin/organizations").then(r => r.json()).then(setOrganizations).catch(console.error);
  }, []);

  useEffect(() => {
    if (!initialData) {
      fetch("/api/admin/aws/resources").then(r => r.json()).then(setExistingAwsResources).catch(console.error);
    }
  }, [initialData]);

  const handleCopyFromAws = (resourceKey: string) => {
    const resource = existingAwsResources.find(r => r.resourceKey === resourceKey);
    if (!resource) { setCopySourceKey(""); return; }
    setCopySourceKey(resourceKey);
    setFormData(prev => ({
      ...prev,
      name: resource.name || "",
      awsAccountId: resource.awsAccountId || "",
      roleArn: resource.roleArn || "",
      region: resource.region || "us-east-1",
      destination: resource.destination || "https://console.aws.amazon.com/",
      issuer: resource.issuer || "internal-broker",
      sessionDurationSeconds: resource.sessionDurationSeconds || 3600,
      externalId: resource.externalId || "",
      stsStrategy: resource.stsStrategy || "federation_token",
      ssoStartUrl: resource.ssoStartUrl || "",
      ssoPermissionSetName: resource.ssoPermissionSetName || "",
      ssoRegion: resource.ssoRegion || "",
      environment: resource.environment || "production",
      description: resource.description || "",
      organizationId: resource.organizationId || prev.organizationId,
      availablePolicyArns: (resource.availablePolicyArns || []) as string[],
      sessionName: resource.sessionName || "",
      // accessKeyId and secretAccessKey intentionally excluded
    }));
  };

  useEffect(() => {
    const fetchCredentials = async () => {
      if (!initialData?.resourceKey) return;
      const secretRef = `aws/resource/${initialData.resourceKey}`;
      try {
        const res = await fetch(`/api/admin/secrets?secretRef=${encodeURIComponent(secretRef)}&kind=aws_iam_credentials`);
        if (res.ok) {
          const secret = await res.json();
          setFormData(prev => ({
            ...prev,
            accessKeyId: secret.payload?.accessKeyId || "",
            secretAccessKey: secret.payload?.secretAccessKey || "",
          }));
        }
      } catch (err) {
        console.error("Failed to fetch AWS credentials:", err);
      }
    };

    fetchCredentials();
  }, [initialData]);

  useEffect(() => {
    if (!initialData?.resourceKey || formData.stsStrategy !== "aws_sso") return;
    const ref = `aws/resource/${initialData.resourceKey}/sso-oidc`;
    fetch(`/api/admin/secrets?secretRef=${encodeURIComponent(ref)}&kind=aws_sso_oidc`)
      .then((r) => setSsoConnected(r.ok))
      .catch(() => setSsoConnected(false));
  }, [initialData?.resourceKey, formData.stsStrategy]);

  const handleSsoConnect = async () => {
    if (!initialData?.resourceKey) return;
    setSsoWizardOpen(true);
    setSsoWizardStep("loading");
    setSsoWizardData(null);
    setSsoWizardError(null);
    try {
      const res = await fetch("/api/admin/aws/sso/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resourceKey: initialData.resourceKey,
          ssoStartUrl: formData.ssoStartUrl,
          ssoRegion: formData.ssoRegion || formData.region || "us-east-1",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to start SSO setup");
      setSsoWizardData(data);
      setSsoWizardStep("ready");
      // Start polling
      const pollInterval = setInterval(async () => {
        try {
          const pollRes = await fetch("/api/admin/aws/sso/activate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ resourceKey: initialData.resourceKey }),
          });
          const pollData = await pollRes.json();
          if (pollData.status === "success") {
            clearInterval(pollInterval);
            setSsoWizardStep("success");
            setSsoConnected(true);
          } else if (pollData.status === "expired") {
            clearInterval(pollInterval);
            setSsoWizardStep("expired");
          } else if (pollData.status === "error") {
            clearInterval(pollInterval);
            setSsoWizardStep("error");
            setSsoWizardError(pollData.error || "AWS returned an unexpected error during device code exchange.");
          }
          // "pending" → do nothing, keep polling
        } catch {
          clearInterval(pollInterval);
          setSsoWizardStep("error");
          setSsoWizardError("Polling failed — check network and try again.");
        }
      }, 5000);
      // Safety timeout matching expiresIn
      setTimeout(() => {
        clearInterval(pollInterval);
        setSsoWizardStep((prev) => (prev === "ready" || prev === "polling") ? "expired" : prev);
      }, (data.expiresIn || 600) * 1000);
    } catch (err: any) {
      setSsoWizardStep("error");
      setSsoWizardError(err.message || "Unknown error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const isEdit = !!initialData;
      const { accessKeyId, secretAccessKey, sessionToken: _sessionToken, ...resourceFields } = formData;
      const payload = isEdit
        ? { id: initialData.id, resourceKey: initialData.resourceKey, ...resourceFields }
        : { ...resourceFields };

      const res = await fetch("/api/admin/aws/resources", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Failed to ${isEdit ? "update" : "create"} AWS resource`);

      // Save IAM credentials scoped to this resource
      if (accessKeyId || secretAccessKey) {
        const resourceKey = isEdit ? initialData.resourceKey : data.resourceKey;
        await fetch("/api/admin/secrets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            secretRef: `aws/resource/${resourceKey}`,
            kind: "aws_iam_credentials",
            payload: { accessKeyId, secretAccessKey },
            metadata: { resourceKey, label: `${formData.name} IAM Credentials` },
          }),
        });
      }

      onSuccess(`AWS Resource "${data.name}" ${isEdit ? "updated" : "created"} successfully!`);

      if (!isEdit) {
        setFormData({
          name: "",
          awsAccountId: "",
          roleArn: "",
          region: "us-east-1",
          destination: "https://console.aws.amazon.com/",
          issuer: "internal-broker",
          sessionDurationSeconds: 3600,
          externalId: "",
          stsStrategy: "federation_token",
          ssoStartUrl: "",
          ssoPermissionSetName: "",
          ssoRegion: "",
          environment: "production",
          description: "",
          organizationId: "",
          availablePolicyArns: [] as string[],
          sessionName: "",
          accessKeyId: "",
          secretAccessKey: "",
          sessionToken: "",
        });
      } else if (onCancelEdit) {
        onCancelEdit();
      }
    } catch (err: any) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const awsCopyOptions = formData.organizationId
    ? existingAwsResources.filter((r: any) => r.organizationId === formData.organizationId)
    : existingAwsResources;

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Grid container spacing={4}>
        {!initialData && existingAwsResources.length > 0 && (
          <Grid size={12}>
            <Box sx={{ p: 3, borderRadius: 3, border: `1px dashed ${alpha(theme.palette.warning.main, 0.35)}`, bgcolor: alpha(theme.palette.warning.main, 0.03), mb: 1 }}>
              <Typography variant="caption" sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1, fontWeight: 800, color: 'warning.main', letterSpacing: '0.08em' }}>
                <Copy size={13} /> COPY CONFIGURATION FROM EXISTING AWS RESOURCE
              </Typography>
              <FormControl fullWidth size="small">
                <Select value={copySourceKey} onChange={(e) => handleCopyFromAws(e.target.value)} displayEmpty>
                  <MenuItem value=""><em>Select an AWS resource to copy from{formData.organizationId ? " (filtered to selected org)" : ""}…</em></MenuItem>
                  {awsCopyOptions.map((r: any) => (
                    <MenuItem key={r.resourceKey} value={r.resourceKey}>
                      {r.name}
                      <Typography component="span" variant="caption" sx={{ ml: 1, color: 'text.secondary', fontFamily: 'monospace' }}>({r.awsAccountId})</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {copySourceKey && (
                <Typography variant="caption" sx={{ mt: 1, display: 'block', color: 'text.secondary' }}>
                  Configuration copied — IAM broker credentials are excluded and must be filled in separately below.
                </Typography>
              )}
            </Box>
          </Grid>
        )}
        {initialData?.resourceKey && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>RESOURCE KEY</Typography>
            <TextField
              fullWidth
              variant="outlined"
              value={initialData.resourceKey}
              disabled
              InputProps={{ sx: { fontFamily: 'monospace', color: 'text.secondary' } }}
            />
          </Grid>
        )}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>ORGANIZATION</Typography>
          <FormControl fullWidth>
            <Select
              value={formData.organizationId}
              onChange={(e) => setFormData({ ...formData, organizationId: e.target.value })}
              displayEmpty
            >
              <MenuItem value=""><em>Unassigned</em></MenuItem>
              {organizations.map((org: any) => (
                <MenuItem key={org.id} value={org.id}>{org.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>TENANT NAME</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="e.g. AWS Production"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>AWS ACCOUNT ID</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="123456789012"
            value={formData.awsAccountId}
            onChange={(e) => setFormData({ ...formData, awsAccountId: e.target.value })}
            required
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        {formData.stsStrategy === "assume_role" && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>IAM ROLE ARN</Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="arn:aws:iam::123456789012:role/MyRoleName"
              value={formData.roleArn}
              onChange={(e) => setFormData({ ...formData, roleArn: e.target.value })}
              required
              error={formData.roleArn.includes(":user/")}
              helperText={
                formData.roleArn.includes(":user/")
                  ? "This looks like an IAM user ARN. AssumeRole requires a role ARN — change \":user/\" to \":role/\", or switch STS Strategy to \"Federation Token\"."
                  : "Must be a role ARN: arn:aws:iam::ACCOUNT:role/ROLE_NAME"
              }
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>REGION</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="us-east-1"
            value={formData.region}
            onChange={(e) => setFormData({ ...formData, region: e.target.value })}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>STS STRATEGY</Typography>
          <FormControl fullWidth>
            <Select
              value={formData.stsStrategy}
              onChange={(e) => setFormData({ ...formData, stsStrategy: e.target.value })}
            >
              <MenuItem value="assume_role">Assume Role (STS)</MenuItem>
              <MenuItem value="federation_token">Federation Token (Identity)</MenuItem>
              <MenuItem value="aws_sso">AWS SSO (Identity Center)</MenuItem>
            </Select>
          </FormControl>
          {formData.stsStrategy === "federation_token" && (
            <Box sx={{ mt: 1, px: 1.5, py: 1, bgcolor: "info.main", opacity: 0.85, borderRadius: 2 }}>
              <Typography variant="caption" sx={{ color: "info.contrastText", fontWeight: 600, display: "block" }}>
                Federation Token mode: the broker IAM user's own credentials are used directly — no role ARN needed.
                The broker user must have <code style={{ fontSize: "0.7rem" }}>sts:GetFederationToken</code> permission and must use long-term (non-temporary) credentials.
              </Typography>
            </Box>
          )}
          {formData.stsStrategy === "aws_sso" && (
            <Box sx={{ mt: 1, px: 1.5, py: 1, bgcolor: "info.main", opacity: 0.85, borderRadius: 2 }}>
              <Typography variant="caption" sx={{ color: "info.contrastText", fontWeight: 600, display: "block" }}>
                AWS SSO mode: users are redirected to the Identity Center access portal — no broker IAM credentials needed. Provide the SSO start URL below.
              </Typography>
            </Box>
          )}
        </Grid>
        {formData.stsStrategy === "aws_sso" && (
          <Grid size={12}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>SSO START URL <Typography component="span" variant="caption" sx={{ color: 'error.main' }}>*</Typography></Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="https://d-xxxxxxxxxx.awsapps.com/start"
              value={formData.ssoStartUrl}
              onChange={(e) => setFormData({ ...formData, ssoStartUrl: e.target.value })}
              required={formData.stsStrategy === "aws_sso"}
              helperText="Your access portal URL — found in IAM Identity Center → Dashboard → AWS access portal URL. Not the identitycenter.amazonaws.com URL shown in the Get credentials dialog."
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        {formData.stsStrategy === "aws_sso" && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>PERMISSION SET NAME <Typography component="span" variant="caption" sx={{ color: 'text.disabled', ml: 0.5 }}>optional</Typography></Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="e.g. AdministratorAccess"
              value={formData.ssoPermissionSetName}
              onChange={(e) => setFormData({ ...formData, ssoPermissionSetName: e.target.value })}
              helperText="When set, users are deep-linked directly to this account + permission set"
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        {formData.stsStrategy === "aws_sso" && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>SSO REGION <Typography component="span" variant="caption" sx={{ color: 'text.disabled', ml: 0.5 }}>required</Typography></Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="us-east-1"
              value={formData.ssoRegion}
              onChange={(e) => setFormData({ ...formData, ssoRegion: e.target.value })}
              helperText="AWS region of your IAM Identity Center instance"
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        {formData.stsStrategy === "aws_sso" && initialData?.resourceKey && (
          <Grid size={12}>
            <Box sx={{ p: 2.5, borderRadius: 3, border: `1px solid ${alpha(ssoConnected ? theme.palette.success.main : theme.palette.warning.main, 0.4)}`, bgcolor: alpha(ssoConnected ? theme.palette.success.main : theme.palette.warning.main, 0.04) }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1.5}>
                <Stack direction="row" alignItems="center" gap={1.5}>
                  <ShieldCheck size={18} color={ssoConnected ? theme.palette.success.main : theme.palette.warning.main} />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: ssoConnected ? "success.main" : "warning.main" }}>
                      {ssoConnected === null ? "Checking SSO connection…" : ssoConnected ? "SSO Connected" : "SSO Not Connected"}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {ssoConnected
                        ? "Refresh token is stored. Users can launch the console without entering credentials."
                        : "Complete device authorization so the broker can generate temporary credentials on each tile click."}
                    </Typography>
                  </Box>
                </Stack>
                <Button
                  type="button"
                  variant={ssoConnected ? "outlined" : "contained"}
                  size="small"
                  onClick={handleSsoConnect}
                  disabled={!formData.ssoStartUrl || !formData.ssoRegion}
                  startIcon={<KeyRound size={14} />}
                  sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none", whiteSpace: "nowrap" }}
                >
                  {ssoConnected ? "Re-connect SSO" : "Connect SSO"}
                </Button>
              </Stack>
              {(!formData.ssoStartUrl || !formData.ssoRegion) && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                  Fill in SSO Start URL and SSO Region above, then save before connecting.
                </Typography>
              )}
            </Box>
          </Grid>
        )}
        {formData.stsStrategy !== "aws_sso" && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>SESSION NAME</Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="e.g. broker-session (leave blank to use user email)"
              value={formData.sessionName}
              onChange={(e) => setFormData({ ...formData, sessionName: e.target.value })}
              helperText="Appears as RoleSessionName in CloudTrail. Blank = authenticated user's email."
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        {formData.stsStrategy !== "aws_sso" && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>SESSION TTL (SECONDS)</Typography>
            <TextField
              fullWidth
              type="number"
              variant="outlined"
              value={formData.sessionDurationSeconds}
              onChange={(e) => setFormData({ ...formData, sessionDurationSeconds: Number(e.target.value) })}
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}

        {/* IAM Credentials Section — hidden for AWS SSO (no broker creds needed) */}
        {formData.stsStrategy !== "aws_sso" && (
        <Grid size={12}>
          <Divider sx={{ my: 4 }}>
            <Chip
              icon={<ShieldCheck size={14} />}
              label="IAM BROKER CREDENTIALS"
              sx={{ fontWeight: 800, fontSize: '0.65rem', letterSpacing: '0.05em' }}
            />
          </Divider>
        </Grid>
        )}

        {formData.stsStrategy !== "aws_sso" && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>ACCESS KEY ID</Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="AKIA..."
              value={formData.accessKeyId}
              onChange={(e) => { setFormData({ ...formData, accessKeyId: e.target.value }); setDetectedPolicies(null); setDetectedCallerArn(null); setDetectedAuthType(null); setDetectedSsoInfo(null); }}
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        {formData.stsStrategy !== "aws_sso" && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>SECRET ACCESS KEY</Typography>
            <TextField
              fullWidth
              type="password"
              variant="outlined"
              placeholder="••••••••••••"
              value={formData.secretAccessKey}
              onChange={(e) => { setFormData({ ...formData, secretAccessKey: e.target.value }); setDetectedPolicies(null); setDetectedCallerArn(null); setDetectedAuthType(null); setDetectedSsoInfo(null); }}
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        {formData.stsStrategy !== "aws_sso" && (
          <Grid size={12}>
            <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>
              SESSION TOKEN
              <Typography component="span" variant="caption" sx={{ ml: 1, fontWeight: 400, color: 'text.disabled' }}>
                optional — required for temporary credentials (not stored)
              </Typography>
            </Typography>
            <TextField
              fullWidth
              type="password"
              variant="outlined"
              placeholder="Leave blank for long-term IAM credentials"
              value={formData.sessionToken}
              onChange={(e) => { setFormData({ ...formData, sessionToken: e.target.value }); setDetectedPolicies(null); setDetectedCallerArn(null); setDetectedAuthType(null); setDetectedSsoInfo(null); }}
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
            />
          </Grid>
        )}
        <Grid size={12}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>CONSOLE HANDOFF TARGET</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="https://console.aws.amazon.com/"
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace' } }}
          />
        </Grid>
        <Grid size={12}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 0.5 }}>
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>
                AVAILABLE POLICIES
              </Typography>
              {detectedCallerArn && (
                <Box component="span" sx={{ ml: 1.5, display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                  <Typography component="span" variant="caption" sx={{ color: 'success.main', fontFamily: 'monospace', fontSize: '0.65rem' }}>
                    {detectedCallerArn}
                  </Typography>
                  {detectedAuthType && (
                    <Chip
                      size="small"
                      label={detectedAuthType === "AWS_SSO" ? "AWS SSO" : detectedAuthType === "IAM_USER" ? "IAM User" : "IAM Role"}
                      color={detectedAuthType === "AWS_SSO" ? "info" : "success"}
                      variant="outlined"
                      sx={{ height: 16, fontSize: '0.6rem', fontWeight: 700, '& .MuiChip-label': { px: 0.75 } }}
                    />
                  )}
                  {detectedSsoInfo && (
                    <Typography component="span" variant="caption" sx={{ color: 'info.main', fontSize: '0.65rem' }}>
                      Permission Set: <strong>{detectedSsoInfo.permissionSetName}</strong>
                      {detectedSsoInfo.hasInlinePolicy && " · has inline policy"}
                    </Typography>
                  )}
                </Box>
              )}
            </Box>
            <Button
              type="button"
              size="small"
              variant="outlined"
              disabled={detectingPolicies || (!formData.accessKeyId && !formData.secretAccessKey && !initialData?.resourceKey)}
              onClick={async () => {
                setDetectingPolicies(true);
                const usingStoredKeys = !formData.accessKeyId && !formData.secretAccessKey && !!initialData?.resourceKey;
                try {
                  const res = await fetch("/api/admin/aws/policies", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(
                      usingStoredKeys
                        ? { resourceKey: initialData.resourceKey, region: formData.region || "us-east-1" }
                        : {
                            accessKeyId: formData.accessKeyId,
                            secretAccessKey: formData.secretAccessKey,
                            ...(formData.sessionToken ? { sessionToken: formData.sessionToken } : {}),
                            region: formData.region || "us-east-1",
                          }
                    ),
                  });
                  const data = await res.json();
                  if (!res.ok) throw new Error(data.error || "Failed to detect policies");
                  const detected: string[] = data.policyArns ?? [];
                  setDetectedPolicies(detected);
                  setDetectedCallerArn(data.callerArn ?? null);
                  setDetectedAuthType(data.authType ?? null);
                  setDetectedSsoInfo(data.ssoInfo ?? null);
                  // Auto-select all detected policies (replacing previous selection)
                  if (detected.length > 0) {
                    setFormData((prev) => ({ ...prev, availablePolicyArns: detected }));
                  } else {
                    onError("No managed policies found on these credentials.");
                  }
                } catch (err: any) {
                  onError(err.message);
                } finally {
                  setDetectingPolicies(false);
                }
              }}
              startIcon={detectingPolicies ? <CircularProgress size={12} /> : <Search size={13} />}
              sx={{ borderRadius: 2, fontWeight: 700, fontSize: '0.7rem', textTransform: 'none', whiteSpace: 'nowrap' }}
            >
              {detectingPolicies
                ? "Detecting…"
                : detectedPolicies
                  ? "Re-detect"
                  : (!formData.accessKeyId && !formData.secretAccessKey && initialData?.resourceKey)
                    ? "Detect from Stored Keys"
                    : "Detect from Keys"}
            </Button>
          </Stack>
          {(() => {
            // What to show in the checklist:
            // 1. After detection → detected policies only
            // 2. Edit mode, no detection yet → saved policies on this resource
            // 3. New resource, no detection yet → empty (prompt to detect)
            const listPolicies: string[] =
              detectedPolicies ??
              (initialData?.availablePolicyArns?.length > 0 ? initialData.availablePolicyArns : []);

            const hasKeys = formData.accessKeyId || formData.secretAccessKey || initialData?.resourceKey;

            if (listPolicies.length === 0) {
              return (
                <Box sx={{ border: `1px dashed ${theme.palette.divider}`, borderRadius: 3, p: 3, textAlign: "center" }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 0.5 }}>
                    No policies to show yet
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {hasKeys
                      ? "Click \"Detect from Keys\" above to load the policies accessible with these credentials."
                      : "Enter credentials above and click \"Detect from Keys\" to load accessible policies."}
                  </Typography>
                </Box>
              );
            }

            return (
              <>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1.5 }}>
                  {detectedPolicies
                    ? `${detectedPolicies.length} polic${detectedPolicies.length !== 1 ? "ies" : "y"} detected${detectedSsoInfo ? ` from SSO permission set "${detectedSsoInfo.permissionSetName}"` : " from credentials"} — check the ones to make available for user assignment.`
                    : `${listPolicies.length} polic${listPolicies.length !== 1 ? "ies" : "y"} saved on this resource. Click "Re-detect" to refresh from current credentials.`}
                </Typography>
                <PolicyChecklist
                  availablePolicies={listPolicies}
                  selected={formData.availablePolicyArns}
                  onChange={(next) => setFormData({ ...formData, availablePolicyArns: next })}
                />
                {formData.availablePolicyArns.length > 0 && (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 0.75, display: "block" }}>
                    {formData.availablePolicyArns.length} polic{formData.availablePolicyArns.length !== 1 ? "ies" : "y"} selected
                  </Typography>
                )}
              </>
            );
          })()}
        </Grid>

        <Grid size={12}>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              color="warning"
              sx={{ flex: 1, h: 56, fontWeight: 800, color: 'black' }}
              startIcon={loading ? <CircularProgress size={20} /> : <Combine size={20} />}
            >
              {initialData ? "Update Infrastructure" : "Establish AWS Federation"}
            </Button>
            {onCancelEdit && (
              <Button
                variant="outlined"
                size="large"
                onClick={onCancelEdit}
                sx={{ px: 4, borderRadius: 3, fontWeight: 700 }}
              >
                Cancel
              </Button>
            )}
          </Stack>
        </Grid>
      </Grid>

      {/* SSO Device Auth Wizard Dialog */}
      <Dialog open={ssoWizardOpen} onClose={() => ssoWizardStep !== "ready" && setSsoWizardOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 4 } }}>
        <DialogTitle sx={{ fontWeight: 800, pb: 1 }}>
          {ssoWizardStep === "success" ? "SSO Connected" : ssoWizardStep === "expired" ? "Authorization Expired" : ssoWizardStep === "error" ? "Setup Failed" : "Connect AWS SSO"}
        </DialogTitle>
        <DialogContent>
          {(ssoWizardStep === "idle" || ssoWizardStep === "loading") && (
            <Stack alignItems="center" gap={2} py={3}>
              <CircularProgress size={36} />
              <Typography color="text.secondary">Starting device authorization…</Typography>
            </Stack>
          )}
          {(ssoWizardStep === "ready" || ssoWizardStep === "polling") && ssoWizardData && (
            <Stack gap={2.5}>
              <Alert severity="info" sx={{ borderRadius: 2 }}>
                Open the link below in your browser and enter the code to approve access. This tab will update automatically once approved.
              </Alert>
              <Box sx={{ p: 2, bgcolor: "action.hover", borderRadius: 2 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: "text.secondary", letterSpacing: "0.1em", display: "block", mb: 0.5 }}>VERIFICATION URL</Typography>
                <Typography variant="body2" sx={{ fontFamily: "monospace", wordBreak: "break-all", color: "primary.main" }}>
                  {ssoWizardData.verificationUriComplete || ssoWizardData.verificationUri}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ flex: 1, p: 2, bgcolor: "action.hover", borderRadius: 2 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "text.secondary", letterSpacing: "0.1em", display: "block", mb: 0.5 }}>USER CODE</Typography>
                  <Typography variant="h5" sx={{ fontFamily: "monospace", letterSpacing: "0.25em", fontWeight: 800 }}>
                    {ssoWizardData.userCode}
                  </Typography>
                </Box>
                <Stack gap={1}>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => window.open(ssoWizardData.verificationUriComplete || ssoWizardData.verificationUri, "_blank")}
                    sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none", whiteSpace: "nowrap" }}
                  >
                    Open in Browser
                  </Button>
                </Stack>
              </Box>
              <Stack direction="row" alignItems="center" gap={1.5}>
                <CircularProgress size={14} />
                <Typography variant="caption" color="text.secondary">
                  Waiting for approval… This dialog will update automatically. Expires in {Math.round((ssoWizardData.expiresIn || 600) / 60)} minutes.
                </Typography>
              </Stack>
            </Stack>
          )}
          {ssoWizardStep === "success" && (
            <Stack alignItems="center" gap={2} py={3}>
              <ShieldCheck size={48} color={theme.palette.success.main} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: "success.main" }}>SSO Authorization Approved</Typography>
              <Typography color="text.secondary" textAlign="center">
                The refresh token is now stored. Users will be automatically logged into the AWS Console when they click this tile — no credentials needed.
              </Typography>
            </Stack>
          )}
          {ssoWizardStep === "expired" && (
            <Stack alignItems="center" gap={2} py={3}>
              <AlertCircle size={48} color={theme.palette.warning.main} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: "warning.main" }}>Authorization Expired</Typography>
              <Typography color="text.secondary" textAlign="center">
                The device code expired before it was approved. Click "Try Again" to start a new authorization.
              </Typography>
            </Stack>
          )}
          {ssoWizardStep === "error" && (
            <Stack alignItems="center" gap={2} py={3}>
              <AlertCircle size={48} color={theme.palette.error.main} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: "error.main" }}>Setup Failed</Typography>
              <Typography color="text.secondary" textAlign="center">{ssoWizardError}</Typography>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          {ssoWizardStep === "success" && (
            <Button variant="contained" onClick={() => setSsoWizardOpen(false)} sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none" }}>
              Done
            </Button>
          )}
          {(ssoWizardStep === "expired" || ssoWizardStep === "error") && (
            <>
              <Button variant="outlined" onClick={() => setSsoWizardOpen(false)} sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none" }}>
                Cancel
              </Button>
              <Button variant="contained" onClick={handleSsoConnect} sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none" }}>
                Try Again
              </Button>
            </>
          )}
          {(ssoWizardStep === "ready" || ssoWizardStep === "polling") && (
            <Button variant="outlined" color="error" onClick={() => setSsoWizardOpen(false)} sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none" }}>
              Cancel
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function CreateUserForm({ onSuccess, onError }: AdminActionProps) {
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const { user } = useApp();
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    role: "user",
    organizationIds: [] as string[],
  });

  useEffect(() => {
    fetch("/api/admin/organizations").then(r => r.json()).then(setOrganizations).catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create user");
      onSuccess(`User "${data.name}" created successfully!`);
      setFormData({
        email: "",
        name: "",
        role: "user",
        organizationIds: [],
      });
    } catch (err: any) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>IDENTITY EMAIL</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="developer@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Fingerprint size={18} color={theme.palette.text.secondary} />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>LEGAL NAME</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>ACCESS ENTITLEMENT</Typography>
          <FormControl fullWidth>
            <Select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <MenuItem value="user">Standard Developer</MenuItem>
              {(user?.role === "super_admin" || user?.role === "admin") && <MenuItem value="admin">Cluster Administrator</MenuItem>}
              <MenuItem value="readonly">Read-Only Auditor</MenuItem>
              <MenuItem value="director">Director</MenuItem>
              <MenuItem value="pm">Project Manager</MenuItem>
              {user?.role === "super_admin" && <MenuItem value="super_admin">Super Administrator</MenuItem>}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={12}>
          <Typography variant="caption" sx={{ mb: 2, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>RESOURCE ACCESS</Typography>
          <Box sx={{ p: 2, borderRadius: 3, bgcolor: alpha(theme.palette.info.main, 0.06), border: `1px dashed ${alpha(theme.palette.info.main, 0.3)}` }}>
            <Typography variant="body2" sx={{ color: 'info.light', fontStyle: 'italic' }}>Resources can be assigned to this user after creation via the &quot;Assign Resource&quot; workflow in the Users table.</Typography>
          </Box>
        </Grid>
        <Grid size={12}>
          <Typography variant="caption" sx={{ mb: 2, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>ORGANIZATION MEMBERSHIP</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3, p: 2, borderRadius: 3, bgcolor: alpha(theme.palette.background.paper, 0.4), border: `1px solid ${theme.palette.divider}` }}>
            {formData.organizationIds.map((orgId) => {
              const org = organizations.find((o: any) => o.id === orgId);
              return (
                <Chip
                  key={orgId}
                  label={org?.name || orgId}
                  onDelete={() => setFormData({ ...formData, organizationIds: formData.organizationIds.filter((id) => id !== orgId) })}
                  icon={<Building2 size={14} />}
                  sx={{ borderRadius: 2, fontWeight: 700, bgcolor: alpha(theme.palette.success.main, 0.1), color: 'success.light' }}
                />
              );
            })}
            {formData.organizationIds.length === 0 && (
              <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>No organizations assigned yet.</Typography>
            )}
          </Box>
          <FormControl fullWidth>
            <Select
              value=""
              onChange={(e) => {
                const orgId = e.target.value as string;
                if (orgId && !formData.organizationIds.includes(orgId)) {
                  setFormData({ ...formData, organizationIds: [...formData.organizationIds, orgId] });
                }
              }}
              displayEmpty
            >
              <MenuItem value="" disabled><em>Select organization to assign</em></MenuItem>
              {organizations.filter((o: any) => !formData.organizationIds.includes(o.id)).map((org: any) => (
                <MenuItem key={org.id} value={org.id}>{org.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={12}>
          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            sx={{ py: 2, fontWeight: 800, mt: 2 }}
          >
            Provision Active Identity
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}

function OrganizationsPanel({ onSuccess, onError }: AdminActionProps) {
  const [orgs, setOrgs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const theme = useTheme();
  const { user } = useApp();
  const isSuperAdminUser = user?.role === "super_admin";
  const isGlobalAdmin = user?.role === "super_admin" || user?.role === "admin";
  // Directors and PMs can also create organizations — they're auto-enrolled as
  // owner of whatever org they create, so they don't need global admin powers.
  const canCreateOrg = isSuperAdminUser || user?.role === "director" || user?.role === "pm";

  // Inline expand state — tracks which org IDs are expanded
  const [expandedOrgs, setExpandedOrgs] = useState<Set<string>>(new Set());
  // Members cache per org
  const [orgMembers, setOrgMembers] = useState<Record<string, any[]>>({});
  const [loadingOrgs, setLoadingOrgs] = useState<Set<string>>(new Set());
  // Add-member state per org
  const [addState, setAddState] = useState<Record<string, { email: string; role: string; saving: boolean }>>({});
  // All users for add-member lookup
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [usersLoaded, setUsersLoaded] = useState(false);

  const fetchOrgs = async () => {
    try {
      const res = await fetch("/api/admin/organizations");
      if (res.ok) setOrgs(await res.json());
    } catch (err) {
      console.error("Failed to fetch organizations:", err);
    }
  };

  useEffect(() => { fetchOrgs(); }, []);

  // Lazy-load all users once (for add-member dropdowns) — scope=all so
  // owners/admins can search every user in the system, not just users
  // already in an org they manage.
  const ensureUsersLoaded = async () => {
    if (usersLoaded) return;
    try {
      const res = await fetch("/api/admin/users?scope=all");
      if (res.ok) { setAllUsers(await res.json()); setUsersLoaded(true); }
    } catch (err) { console.error(err); }
  };

  const fetchMembers = async (orgId: string) => {
    setLoadingOrgs((prev) => new Set(prev).add(orgId));
    try {
      const res = await fetch(`/api/admin/organizations/members?organizationId=${orgId}`);
      if (res.ok) {
        const data = await res.json();
        setOrgMembers((prev) => ({ ...prev, [orgId]: data }));
      }
    } catch (err) { console.error(err); }
    finally { setLoadingOrgs((prev) => { const n = new Set(prev); n.delete(orgId); return n; }); }
  };

  const toggleExpand = (orgId: string) => {
    setExpandedOrgs((prev) => {
      const n = new Set(prev);
      if (n.has(orgId)) { n.delete(orgId); } else { n.add(orgId); fetchMembers(orgId); ensureUsersLoaded(); }
      return n;
    });
  };

  // For global admin: expand all orgs and load all members on mount
  useEffect(() => {
    if (isGlobalAdmin && orgs.length > 0) {
      const ids = new Set(orgs.map((o) => o.id));
      setExpandedOrgs(ids);
      ids.forEach((id) => fetchMembers(id));
      ensureUsersLoaded();
    }
  }, [isGlobalAdmin, orgs.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/organizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create organization");
      onSuccess(`Organization "${data.name}" created successfully!`);
      setFormData({ name: "", description: "" });
      fetchOrgs();
    } catch (err: any) { onError(err.message); }
    finally { setLoading(false); }
  };

  const handleChangeRole = async (orgId: string, userId: string, newRole: string) => {
    try {
      const res = await fetch("/api/admin/organizations/members", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationId: orgId, userId, role: newRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update role");
      onSuccess("Role updated successfully");
      fetchMembers(orgId);
    } catch (err: any) { onError(err.message); }
  };

  const handleRemoveMember = async (orgId: string, userId: string, email: string) => {
    try {
      const res = await fetch("/api/admin/organizations/members", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationId: orgId, userId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to remove member");
      onSuccess(`${email} removed`);
      fetchMembers(orgId);
      fetchOrgs();
    } catch (err: any) { onError(err.message); }
  };

  const handleToggleAdminView = async (org: any, enabled: boolean) => {
    try {
      const res = await fetch("/api/admin/organizations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: org.id, name: org.name, description: org.description, allowAdminResourceView: enabled }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update organization");
      setOrgs(prev => prev.map(o => o.id === org.id ? { ...o, allowAdminResourceView: enabled } : o));
      onSuccess(`Admin resource view ${enabled ? "enabled" : "disabled"} for ${org.name}`);
    } catch (err: any) { onError(err.message); }
  };

  const handleAddMember = async (orgId: string) => {
    const s = addState[orgId];
    if (!s?.email) return;
    setAddState((p) => ({ ...p, [orgId]: { ...p[orgId], saving: true } }));
    try {
      const matched = allUsers.find((u: any) => u.email === s.email);
      if (!matched) throw new Error(`User "${s.email}" not found in system.`);
      const res = await fetch("/api/admin/organizations/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationId: orgId, userId: matched.id, role: s.role || "member" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add member");
      onSuccess(`${s.email} added as ${s.role || "member"}`);
      setAddState((p) => ({ ...p, [orgId]: { email: "", role: "member", saving: false } }));
      fetchMembers(orgId);
      fetchOrgs();
    } catch (err: any) { onError(err.message); setAddState((p) => ({ ...p, [orgId]: { ...p[orgId], saving: false } })); }
  };

  return (
    <Stack spacing={8}>
      {/* Create Organization — super_admin, director, or pm */}
      {canCreateOrg && (
        <Box>
          <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'primary.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />
            Create Organization
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={4}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>ORGANIZATION NAME</Typography>
                <TextField fullWidth variant="outlined" placeholder="e.g. CodingCops" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>DESCRIPTION</Typography>
                <TextField fullWidth variant="outlined" placeholder="Brief description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </Grid>
              <Grid size={12}>
                <Button fullWidth type="submit" variant="contained" size="large" disabled={loading} sx={{ py: 2, fontWeight: 800 }} startIcon={loading ? <CircularProgress size={20} /> : <Building2 size={20} />}>
                  Create Organization
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Box>
      )}

      {/* Organizations with inline members */}
      <Box>
        <Typography variant="caption" sx={{ mb: 4, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'text.secondary', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
          <Building2 size={16} /> {isGlobalAdmin ? "All Organizations & Members" : "Registered Organizations"}
        </Typography>

        {orgs.length === 0 ? (
          <Paper elevation={0} sx={{ p: 6, textAlign: 'center', borderRadius: 4, border: `1px solid ${theme.palette.divider}` }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>No organizations created yet.</Typography>
          </Paper>
        ) : (
          <Stack spacing={2}>
            {orgs.map((org) => {
              const isExpanded = expandedOrgs.has(org.id);
              const membersList = orgMembers[org.id] || [];
              const isLoading = loadingOrgs.has(org.id);
              const as = addState[org.id] || { email: "", role: "member", saving: false };

              return (
                <Paper key={org.id} elevation={0} sx={{ borderRadius: 4, border: `1px solid ${isExpanded ? alpha(theme.palette.primary.main, 0.3) : theme.palette.divider}`, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                  {/* Org Header Row — clickable to expand */}
                  <Box
                    onClick={() => toggleExpand(org.id)}
                    sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, cursor: 'pointer', '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.03) }, transition: 'background-color 0.15s' }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center" flex={1}>
                      <Building2 size={18} color={theme.palette.primary.main} />
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 800 }}>{org.name}</Typography>
                        {org.description && <Typography variant="caption" sx={{ color: 'text.secondary' }}>{org.description}</Typography>}
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Chip label={`${(org._count?.resources || 0) + (org._count?.awsResources || 0)} resources`} size="small" sx={{ fontWeight: 700, fontSize: '0.6rem', bgcolor: alpha(theme.palette.primary.main, 0.08), color: 'primary.light' }} />
                      <Chip label={`${org._count?.users || 0} members`} size="small" sx={{ fontWeight: 700, fontSize: '0.6rem', bgcolor: alpha(theme.palette.success.main, 0.08), color: 'success.light' }} />
                      {isSuperAdminUser && (
                        <Tooltip title={org.allowAdminResourceView ? "Admins can see all org resources — click to disable" : "Enable: org admins/owners see all resources in this org"}>
                          <Stack direction="row" spacing={0.5} alignItems="center" onClick={(e) => e.stopPropagation()}>
                            <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 700, color: org.allowAdminResourceView ? 'success.main' : 'text.disabled' }}>
                              ADMIN VIEW
                            </Typography>
                            <Switch
                              size="small"
                              checked={!!org.allowAdminResourceView}
                              onChange={(e) => handleToggleAdminView(org, e.target.checked)}
                              color="success"
                            />
                          </Stack>
                        </Tooltip>
                      )}
                      {isExpanded ? <ChevronUp size={16} color={theme.palette.text.secondary} /> : <ChevronDown size={16} color={theme.palette.text.secondary} />}
                    </Stack>
                  </Box>

                  {/* Expanded: Inline Members */}
                  <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                    <Box sx={{ borderTop: `1px solid ${theme.palette.divider}`, px: 3, py: 2, bgcolor: alpha(theme.palette.background.default, 0.3) }}>
                      {/* Add member inline */}
                      <Box sx={{ mb: 2, p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.03), border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}` }}>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }}>
                          <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: '0.08em', minWidth: 90 }}>ADD MEMBER</Typography>
                          <Autocomplete
                            size="small"
                            options={allUsers}
                            getOptionLabel={(option) => `${option.name} (${option.email})`}
                            sx={{ flex: 2 }}
                            value={allUsers.find(u => u.email === as.email) || null}
                            onChange={(_, newValue) => {
                              setAddState((p) => ({ ...p, [org.id]: { ...as, email: newValue ? newValue.email : "" } }))
                            }}
                            renderInput={(params) => (
                              <TextField {...params} variant="outlined" placeholder="Search user by name or email..." sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace', fontSize: '0.8rem' } }} />
                            )}
                          />
                          <FormControl size="small" sx={{ minWidth: 120 }}>
                            <Select value={as.role} onChange={(e) => setAddState((p) => ({ ...p, [org.id]: { ...as, role: e.target.value } }))}>
                              <MenuItem value="member">Member</MenuItem>
                              <MenuItem value="admin">Admin</MenuItem>
                              <MenuItem value="owner">Owner</MenuItem>
                            </Select>
                          </FormControl>
                          <Button variant="contained" size="small" disabled={as.saving || !as.email} onClick={() => handleAddMember(org.id)}
                            startIcon={as.saving ? <CircularProgress size={12} /> : <UserPlus size={12} />}
                            sx={{ fontWeight: 800, px: 2, whiteSpace: 'nowrap', fontSize: '0.7rem' }}>
                            {as.saving ? '…' : 'Add'}
                          </Button>
                        </Stack>
                      </Box>

                      {/* Members Table */}
                      {isLoading ? (
                        <Stack alignItems="center" py={3}><CircularProgress size={22} /><Typography variant="caption" sx={{ mt: 1, color: 'text.secondary' }}>Loading…</Typography></Stack>
                      ) : membersList.length === 0 ? (
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic', display: 'block', textAlign: 'center', py: 3 }}>No members yet.</Typography>
                      ) : (
                        <TableContainer component={Paper} elevation={0} sx={{ bgcolor: 'transparent', border: `1px solid ${theme.palette.divider}`, borderRadius: 3, overflow: 'hidden' }}>
                          <Table size="small">
                            <TableHead sx={{ bgcolor: alpha(theme.palette.background.paper, 0.6) }}>
                              <TableRow>
                                <TableCell sx={{ fontWeight: 800, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.05em' }}>USER</TableCell>
                                <TableCell sx={{ fontWeight: 800, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.05em' }}>GLOBAL ROLE</TableCell>
                                <TableCell sx={{ fontWeight: 800, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.05em' }}>ORG ROLE</TableCell>
                                <TableCell sx={{ fontWeight: 800, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.05em' }} align="right">ACTIONS</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {membersList.map((m: any) => (
                                <TableRow key={m.id} sx={{ '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.03) } }}>
                                  <TableCell sx={{ py: 1.5 }}>
                                    <Stack spacing={0.25}>
                                      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem' }}>{m.user?.name}</Typography>
                                      <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: 'monospace', fontSize: '0.65rem' }}>{m.user?.email}</Typography>
                                    </Stack>
                                  </TableCell>
                                  <TableCell sx={{ py: 1.5 }}>
                                    <Chip label={m.user?.role} size="small" variant="outlined"
                                      color={(m.user?.role === "super_admin" ? "error" : m.user?.role === "admin" ? "warning" : "default") as any}
                                      sx={{ fontWeight: 700, fontSize: '0.6rem', textTransform: 'uppercase' }} />
                                  </TableCell>
                                  <TableCell sx={{ py: 1.5 }}>
                                    <FormControl size="small" sx={{ minWidth: 110 }}>
                                      <Select value={m.role} onChange={(e) => handleChangeRole(org.id, m.userId, e.target.value)}
                                        sx={{ fontWeight: 700, fontSize: '0.75rem', color: m.role === 'owner' ? 'error.main' : m.role === 'admin' ? 'warning.main' : 'text.primary', '& .MuiSelect-select': { py: 0.5 } }}>
                                        <MenuItem value="member">Member</MenuItem>
                                        <MenuItem value="admin">Admin</MenuItem>
                                        <MenuItem value="owner">Owner</MenuItem>
                                      </Select>
                                    </FormControl>
                                  </TableCell>
                                  <TableCell sx={{ py: 1.5 }} align="right">
                                    <Tooltip title="Remove from organization">
                                      <IconButton size="small" onClick={() => handleRemoveMember(org.id, m.userId, m.user?.email)}
                                        sx={{ bgcolor: alpha(theme.palette.error.main, 0.08), color: 'error.main', '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.18) } }}>
                                        <Trash2 size={13} />
                                      </IconButton>
                                    </Tooltip>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      )}
                    </Box>
                  </Collapse>
                </Paper>
              );
            })}
          </Stack>
        )}
      </Box>
    </Stack>
  );
}


// ─── Users Panel ─────────────────────────────────────────────────────────────

function PolicyChecklist({
  availablePolicies,
  selected,
  onChange,
}: {
  availablePolicies: string[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const theme = useTheme();
  const [query, setQuery] = useState("");

  const q = query.toLowerCase().trim();
  const visible = availablePolicies.filter((arn) => {
    if (!q) return true;
    const label = arn.split("/").pop()?.toLowerCase() ?? "";
    return label.includes(q) || arn.toLowerCase().includes(q);
  });

  // Group visible entries using ALL_KNOWN_POLICY_ARNS metadata (falls back to "Other" for custom ARNs)
  const grouped: { group: string; arns: string[] }[] = [];
  const seen = new Set<string>();
  for (const arn of visible) {
    const meta = ALL_KNOWN_POLICY_ARNS.find((p) => p.arn === arn);
    const group = meta?.group ?? "Custom";
    const existing = grouped.find((g) => g.group === group);
    if (existing) { existing.arns.push(arn); } else { grouped.push({ group, arns: [arn] }); }
    seen.add(arn);
  }

  const allVisibleSelected = visible.length > 0 && visible.every((a) => selected.includes(a));
  const someVisibleSelected = visible.some((a) => selected.includes(a));

  const toggleAll = () => {
    if (allVisibleSelected) {
      onChange(selected.filter((a) => !visible.includes(a)));
    } else {
      onChange([...new Set([...selected, ...visible])]);
    }
  };

  return (
    <Box>
      <TextField
        fullWidth
        size="small"
        placeholder="Search policies…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start"><Search size={14} color={theme.palette.text.secondary} /></InputAdornment>
          ),
          endAdornment: query ? (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => setQuery("")} sx={{ p: 0.25 }}>
                <X size={13} />
              </IconButton>
            </InputAdornment>
          ) : null,
        }}
        sx={{ mb: 1, "& .MuiInputBase-root": { borderRadius: 2 } }}
      />

      <Paper
        variant="outlined"
        sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 3, overflow: "hidden", maxHeight: 280, overflowY: "auto" }}
      >
        {/* Select-all row */}
        {visible.length > 0 && (
          <Box
            onClick={toggleAll}
            sx={{
              display: "flex", alignItems: "center", px: 2, py: 1, gap: 1.5, cursor: "pointer",
              borderBottom: `1px solid ${theme.palette.divider}`,
              bgcolor: alpha(theme.palette.primary.main, 0.03),
              "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.06) },
            }}
          >
            <Checkbox
              checked={allVisibleSelected}
              indeterminate={someVisibleSelected && !allVisibleSelected}
              size="small"
              color="warning"
              sx={{ p: 0 }}
            />
            <Typography variant="caption" sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.7rem" }}>
              {allVisibleSelected ? "Deselect all" : `Select all${q ? " matching" : ""}`}
              {" "}
              <span style={{ opacity: 0.6 }}>({visible.length})</span>
            </Typography>
          </Box>
        )}

        {visible.length === 0 && (
          <Box sx={{ px: 2, py: 3, textAlign: "center" }}>
            <Typography variant="caption" color="text.secondary">No policies match "{query}"</Typography>
          </Box>
        )}

        {grouped.map(({ group, arns }) => (
          <Box key={group}>
            {/* Group header */}
            <Box sx={{ px: 2, py: 0.6, bgcolor: alpha(theme.palette.background.default, 0.6), borderBottom: `1px solid ${theme.palette.divider}` }}>
              <Typography variant="caption" sx={{ fontWeight: 800, fontSize: "0.6rem", color: "text.secondary", letterSpacing: "0.08em" }}>
                {group.toUpperCase()}
              </Typography>
            </Box>

            {arns.map((arn, idx) => {
              const checked = selected.includes(arn);
              const label = arn.split("/").pop() ?? arn;
              return (
                <Box
                  key={arn}
                  onClick={() => onChange(checked ? selected.filter((a) => a !== arn) : [...selected, arn])}
                  sx={{
                    display: "flex", alignItems: "center", px: 2, py: 1.25, gap: 1.5, cursor: "pointer",
                    borderBottom: idx < arns.length - 1 ? `1px solid ${theme.palette.divider}` : "none",
                    bgcolor: checked ? alpha(theme.palette.warning.main, 0.05) : "transparent",
                    "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.04) },
                    transition: "background-color 0.12s ease",
                  }}
                >
                  <Checkbox checked={checked} size="small" color="warning" sx={{ p: 0 }} />
                  <Box flex={1} minWidth={0}>
                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.8rem", color: checked ? "warning.main" : "text.primary" }}>
                      {label}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "monospace", fontSize: "0.62rem", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {arn}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

function UsersPanel({ onSuccess, onError }: AdminActionProps) {
  const theme = useTheme();
  const [users, setUsers] = useState<any[]>([]);
  const [allResources, setAllResources] = useState<any[]>([]);
  const [awsResources, setAwsResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Assign dialog
  const [assignTarget, setAssignTarget] = useState<any | null>(null);
  const [assignForm, setAssignForm] = useState({ resourceKey: "", policyArns: [] as string[], sessionName: "" });
  const [saving, setSaving] = useState(false);

  // Manage dialog
  const [manageTarget, setManageTarget] = useState<any | null>(null);
  const [editingPolicies, setEditingPolicies] = useState<Record<string, string[]>>({});
  const [editingSessionNames, setEditingSessionNames] = useState<Record<string, string>>({});
  const [managing, setManaging] = useState<string | null>(null); // resourceKey being acted on

  // Search & Pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Add User modal
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [usersRes, webRes, awsRes] = await Promise.all([
        fetch("/api/admin/users"),
        fetch("/api/admin/apps"),
        fetch("/api/admin/aws/resources"),
      ]);
      if (usersRes.ok) setUsers(await usersRes.json());
      if (webRes.ok) setAllResources(await webRes.json());
      if (awsRes.ok) setAwsResources(await awsRes.json());
    } catch (err) {
      console.error("Failed to load users/resources", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  // ── Assign helpers ────────────────────────────────────────────────────────
  const openAssign = (user: any) => {
    setAssignTarget(user);
    setAssignForm({ resourceKey: "", policyArns: [], sessionName: "" });
  };
  const closeAssign = () => setAssignTarget(null);
  const matchedAwsResource = awsResources.find((r) => r.resourceKey === assignForm.resourceKey);
  const availablePolicies: string[] = matchedAwsResource?.availablePolicyArns || [];

  const handleAssign = async () => {
    if (!assignTarget || !assignForm.resourceKey) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/users/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: assignTarget.email,
          resourceKey: assignForm.resourceKey,
          ...(assignForm.policyArns.length > 0 ? { policyArns: assignForm.policyArns } : {}),
          ...(assignForm.sessionName.trim() ? { sessionName: assignForm.sessionName.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to assign resource");
      onSuccess(data.message || `Resource assigned to ${assignTarget.email}`);
      closeAssign();
      fetchAll();
    } catch (err: any) {
      onError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ── Manage helpers ────────────────────────────────────────────────────────
  const openManage = (user: any) => {
    // Pre-populate editingPolicies from existing awsPolicies
    const init: Record<string, string[]> = {};
    const names: Record<string, string> = {};
    (user.awsPolicies || []).forEach((ap: any) => {
      init[ap.awsResource?.resourceKey] = [...ap.policyArns];
      names[ap.awsResource?.resourceKey] = ap.sessionName || "";
    });
    setEditingPolicies(init);
    setEditingSessionNames(names);
    setManageTarget(user);
  };
  const closeManage = () => { setManageTarget(null); setEditingPolicies({}); setEditingSessionNames({}); };

  const handleRemoveResource = async (userEmail: string, resourceKey: string) => {
    setManaging(resourceKey);
    try {
      const res = await fetch("/api/admin/users/assign", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, resourceKey }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to remove resource");
      onSuccess(data.message || "Access revoked");
      // Refresh user list and then update manageTarget from the fresh data
      await fetchAll();
      // Fetch the user fresh to get updated resourceAccess and awsPolicies
      const freshUsersRes = await fetch("/api/admin/users");
      if (freshUsersRes.ok) {
        const freshUsers = await freshUsersRes.json();
        const updated = freshUsers.find((u: any) => u.email === userEmail);
        if (updated) {
          setManageTarget(updated);
          const init: Record<string, string[]> = {};
          (updated.awsPolicies || []).forEach((ap: any) => {
            init[ap.awsResource?.resourceKey] = [...ap.policyArns];
          });
          setEditingPolicies(init);
        } else {
          setManageTarget(null);
        }
      }
    } catch (err: any) {
      onError(err.message);
    } finally {
      setManaging(null);
    }
  };

  const handleUpdatePolicies = async (userEmail: string, resourceKey: string, policyArns: string[] | undefined, sessionName: string) => {
    setManaging(resourceKey);
    try {
      const res = await fetch("/api/admin/users/assign", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, resourceKey, ...(policyArns ? { policyArns } : {}), sessionName: sessionName.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update policies");
      onSuccess(data.message || "Policies updated");
      fetchAll();
    } catch (err: any) {
      onError(err.message);
    } finally {
      setManaging(null);
    }
  };

  const roleColor = (role: string) => {
    if (role === "super_admin") return "error";
    if (role === "admin") return "warning";
    if (role === "director") return "info";
    if (role === "pm") return "secondary";
    return "default";
  };

  const filteredUsers = users.filter((u) => {
    const term = searchQuery.toLowerCase();
    return u.name?.toLowerCase().includes(term) || u.email?.toLowerCase().includes(term);
  });

  const paginatedUsers = filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleAddUserSuccess = (msg: string) => {
    onSuccess(msg);
    setIsAddUserOpen(false);
    fetchAll();
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: <Search size={16} color={theme.palette.text.secondary} style={{ marginRight: 8 }} />
          }}
          sx={{ width: 300, '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
        />
        <Button
          variant="contained"
          startIcon={<Plus size={16} />}
          onClick={() => setIsAddUserOpen(true)}
          sx={{ borderRadius: 3, fontWeight: 700 }}
        >
          Add New User
        </Button>
      </Box>
      {loading ? (
        <Stack alignItems="center" py={8}>
          <CircularProgress size={32} />
          <Typography variant="caption" sx={{ mt: 2, color: "text.secondary" }}>Loading users…</Typography>
        </Stack>
      ) : (
        <TableContainer component={Paper} elevation={0} sx={{ bgcolor: "transparent", border: `1px solid ${theme.palette.divider}`, borderRadius: 4, overflow: "hidden" }}>
          <Table>
            <TableHead sx={{ bgcolor: alpha(theme.palette.background.paper, 0.6) }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 800, color: "text.secondary", fontSize: "0.7rem", letterSpacing: "0.08em" }}>USER</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "text.secondary", fontSize: "0.7rem", letterSpacing: "0.08em" }}>ROLE</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "text.secondary", fontSize: "0.7rem", letterSpacing: "0.08em" }}>ORGANIZATIONS</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "text.secondary", fontSize: "0.7rem", letterSpacing: "0.08em" }}>RESOURCES</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "text.secondary", fontSize: "0.7rem", letterSpacing: "0.08em" }}>AWS POLICIES</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "text.secondary", fontSize: "0.7rem", letterSpacing: "0.08em" }} align="right">ACTIONS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <Typography variant="caption" sx={{ color: "text.secondary", fontStyle: "italic" }}>No users found.</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedUsers.map((user) => (
                  <TableRow key={user.id} sx={{ "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.03) } }}>
                    <TableCell sx={{ py: 2 }}>
                      <Stack spacing={0.5}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{user.name}</Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "monospace" }}>{user.email}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Chip label={user.role} size="small" color={roleColor(user.role) as any} variant="outlined"
                        sx={{ fontWeight: 700, fontSize: "0.65rem", textTransform: "uppercase" }} />
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Stack direction="row" flexWrap="wrap" gap={0.5}>
                        {user.organizations?.length > 0 ? (
                          user.organizations.map((o: any) => (
                            <Chip key={o.id} icon={<Building2 size={10} />} label={`${o.organization?.name || "—"} · ${o.role || "member"}`} size="small"
                              sx={{ fontSize: "0.65rem", fontWeight: 600, bgcolor: alpha(theme.palette.primary.main, o.role === "owner" ? 0.16 : o.role === "admin" ? 0.12 : 0.08), color: o.role === "owner" ? "error.light" : o.role === "admin" ? "warning.light" : "primary.light" }} />
                          ))
                        ) : <Typography variant="caption" sx={{ color: "text.secondary", fontStyle: "italic" }}>None</Typography>}
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Stack direction="row" flexWrap="wrap" gap={0.5} maxWidth={200}>
                        {user.resourceAccess?.length > 0 ? (
                          user.resourceAccess.map((ra: any) => {
                            const rName = ra.resource?.name || ra.awsResource?.name;
                            const rKey = ra.resource?.resourceKey || ra.awsResource?.resourceKey;
                            return (
                              <Chip key={ra.id} label={rName || rKey} size="small"
                                sx={{ fontFamily: rName ? 'inherit' : 'monospace', fontSize: '0.6rem', fontWeight: 700, bgcolor: alpha(theme.palette.success.main, 0.08), color: 'success.light' }} />
                            );
                          })
                        ) : <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>None</Typography>}
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      {user.awsPolicies?.length > 0 ? (
                        <Stack spacing={0.5}>
                          {user.awsPolicies.map((ap: any) => (
                            <Box key={ap.id}>
                              <Typography variant="caption" sx={{ fontWeight: 700, color: "warning.main", fontSize: "0.65rem" }}>{ap.awsResource?.name}</Typography>
                              <Stack direction="row" flexWrap="wrap" gap={0.5} mt={0.5}>
                                {ap.policyArns.map((arn: string) => (
                                  <Tooltip key={arn} title={arn} placement="top">
                                    <Chip label={arn.split("/").pop()} size="small"
                                      sx={{ fontFamily: "monospace", fontSize: "0.55rem", maxWidth: 140, bgcolor: alpha(theme.palette.warning.main, 0.08), color: "warning.light" }} />
                                  </Tooltip>
                                ))}
                              </Stack>
                            </Box>
                          ))}
                        </Stack>
                      ) : <Typography variant="caption" sx={{ color: "text.secondary", fontStyle: "italic" }}>None</Typography>}
                    </TableCell>
                    <TableCell sx={{ py: 2 }} align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Tooltip title="Assign Resource">
                          <IconButton size="small" onClick={() => openAssign(user)}
                            sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: "primary.main", "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.2) } }}>
                            <UserPlus size={14} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Manage Access">
                          <IconButton size="small" onClick={() => openManage(user)}
                            sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1), color: "warning.main", "&:hover": { bgcolor: alpha(theme.palette.warning.main, 0.2) } }}>
                            <Settings2 size={14} />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!loading && (
        <TablePagination
          component="div"
          count={filteredUsers.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          sx={{ borderTop: 'none', color: 'text.secondary', '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': { fontSize: '0.75rem', fontWeight: 600 } }}
        />
      )}

      {/* ── Add User Dialog ── */}
      <Dialog open={isAddUserOpen} onClose={() => setIsAddUserOpen(false)} maxWidth="md" fullWidth
        PaperProps={{ sx: { borderRadius: 5, bgcolor: theme.palette.background.paper, backgroundImage: "none", border: `1px solid ${theme.palette.divider}` } }}>
        <DialogTitle sx={{ fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "space-between", pb: 1 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <UserPlus size={20} color={theme.palette.success.main} />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'success.main' }}>Provision Active Identity</Typography>
            </Box>
          </Stack>
          <IconButton size="small" onClick={() => setIsAddUserOpen(false)}><X size={16} /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <CreateUserForm onSuccess={handleAddUserSuccess} onError={onError} />
        </DialogContent>
      </Dialog>

      {/* ── Assign Resource Dialog ── */}
      <Dialog open={!!assignTarget} onClose={closeAssign} maxWidth="sm" fullWidth
        PaperProps={{ sx: { borderRadius: 5, bgcolor: theme.palette.background.paper, backgroundImage: "none", border: `1px solid ${theme.palette.divider}` } }}>
        <DialogTitle sx={{ fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "space-between", pb: 1 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <UserPlus size={20} color={theme.palette.primary.main} />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Assign Resource</Typography>
              <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "monospace" }}>{assignTarget?.email}</Typography>
            </Box>
          </Stack>
          <IconButton size="small" onClick={closeAssign}><X size={16} /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={3}>
            <Box>
              <Typography variant="caption" sx={{ mb: 1, display: "block", fontWeight: 800, color: "text.secondary", letterSpacing: "0.08em" }}>SELECT RESOURCE</Typography>
              <Autocomplete
                fullWidth
                options={[
                  ...allResources.map((r: any) => ({ ...r, _type: "web" })),
                  ...awsResources.map((r: any) => ({ ...r, _type: "aws" })),
                ]}
                groupBy={(o) => o._type === "aws" ? "AWS Resources" : "Web Resources"}
                getOptionLabel={(o) => o.name ?? o.resourceKey}
                isOptionEqualToValue={(o, v) => o.resourceKey === v.resourceKey}
                filterOptions={(options, { inputValue }) => {
                  const q = inputValue.toLowerCase();
                  return options.filter((o) =>
                    o.name?.toLowerCase().includes(q) ||
                    o.resourceKey?.toLowerCase().includes(q) ||
                    o.awsAccountId?.toLowerCase().includes(q) ||
                    o.description?.toLowerCase().includes(q)
                  );
                }}
                value={
                  [...allResources, ...awsResources].find((r: any) => r.resourceKey === assignForm.resourceKey) ?? null
                }
                onChange={(_, v) => setAssignForm({ resourceKey: v?.resourceKey ?? "", policyArns: [], sessionName: "" })}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Search by name, resource key, or AWS account…" size="small" />
                )}
                renderOption={(props, o) => (
                  <Box component="li" {...props} key={o.resourceKey}>
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ width: "100%", py: 0.5 }}>
                      {o._type === "aws" ? <Server size={14} /> : <Globe size={14} />}
                      <Box flex={1} minWidth={0}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{o.name}</Typography>
                        <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary", fontSize: "0.65rem" }}>
                          {o.resourceKey}{o.awsAccountId ? ` · ${o.awsAccountId}` : ""}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                )}
                renderGroup={(params) => (
                  <Box key={params.key}>
                    <Typography variant="caption" sx={{ px: 2, py: 0.75, display: "block", fontWeight: 800, fontSize: "0.6rem", letterSpacing: "0.1em", color: "text.secondary", bgcolor: "background.default" }}>
                      — {params.group.toUpperCase()} —
                    </Typography>
                    {params.children}
                  </Box>
                )}
                noOptionsText="No resources match your search"
                sx={{ "& .MuiInputBase-root": { borderRadius: 2 } }}
              />
            </Box>
            {assignTarget?.resourceAccess?.some((ra: any) => (ra.resource?.resourceKey || ra.awsResource?.resourceKey) === assignForm.resourceKey) && (
              <Alert severity="info" variant="outlined" sx={{ borderRadius: 3 }}>
                User already has access. You can still update policies below.
              </Alert>
            )}
            {matchedAwsResource && availablePolicies.length > 0 && (
              <Box>
                <Typography variant="caption" sx={{ mb: 1, display: "block", fontWeight: 800, color: "text.secondary", letterSpacing: "0.08em" }}>
                  SESSION POLICIES
                  <Typography component="span" variant="caption" sx={{ fontWeight: 400, ml: 1, color: "text.secondary" }}>(scope this user's AWS session)</Typography>
                </Typography>
                <PolicyChecklist availablePolicies={availablePolicies} selected={assignForm.policyArns}
                  onChange={(next) => setAssignForm((p) => ({ ...p, policyArns: next }))} />
                {assignForm.policyArns.length > 0 && (
                  <Stack direction="row" flexWrap="wrap" gap={0.5} mt={1.5}>
                    {assignForm.policyArns.map((arn) => (
                      <Chip key={arn} label={arn.split("/").pop()} size="small" color="warning" variant="outlined"
                        onDelete={() => setAssignForm((p) => ({ ...p, policyArns: p.policyArns.filter((a) => a !== arn) }))}
                        sx={{ fontFamily: "monospace", fontSize: "0.65rem", fontWeight: 700 }} />
                    ))}
                  </Stack>
                )}
              </Box>
            )}
            {matchedAwsResource && (
              <Box>
                <Typography variant="caption" sx={{ mb: 1, display: "block", fontWeight: 800, color: "text.secondary", letterSpacing: "0.08em" }}>
                  SESSION NAME
                  <Typography component="span" variant="caption" sx={{ fontWeight: 400, ml: 1, color: "text.secondary" }}>(custom CloudTrail identity, optional)</Typography>
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  placeholder={assignTarget?.email?.split("@")[0] || "session-name"}
                  value={assignForm.sessionName}
                  onChange={(e) => setAssignForm((p) => ({ ...p, sessionName: e.target.value }))}
                  sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace', fontSize: '0.85rem' } }}
                  helperText="2–32 chars. Allowed: a-zA-Z0-9+=,.@_-"
                />
              </Box>
            )}
            {matchedAwsResource && matchedAwsResource.stsStrategy !== "aws_sso" && availablePolicies.length > 0 && assignForm.policyArns.length === 0 && (
              <Alert severity="warning" variant="outlined" sx={{ borderRadius: 3 }}>
                No policy selected — this user won&apos;t be able to launch this AWS resource until at least one policy is assigned.
              </Alert>
            )}
            {matchedAwsResource && availablePolicies.length === 0 && (
              <Alert severity="warning" variant="outlined" sx={{ borderRadius: 3 }}>
                This AWS resource has no available policies configured, so this user won't be able to launch it. Edit the resource to add policy ARNs.
              </Alert>
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button onClick={closeAssign} variant="outlined" sx={{ borderRadius: 3, fontWeight: 700 }}>Cancel</Button>
          <Button onClick={handleAssign} variant="contained" disabled={saving || !assignForm.resourceKey}
            startIcon={saving ? <CircularProgress size={16} /> : <UserPlus size={16} />}
            sx={{ borderRadius: 3, fontWeight: 800 }}>
            {saving ? "Assigning…" : "Assign Resource"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Manage Access Dialog ── */}
      <Dialog open={!!manageTarget} onClose={closeManage} maxWidth="sm" fullWidth
        PaperProps={{ sx: { borderRadius: 5, bgcolor: theme.palette.background.paper, backgroundImage: "none", border: `1px solid ${theme.palette.divider}` } }}>
        <DialogTitle sx={{ fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "space-between", pb: 1 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Settings2 size={20} color={theme.palette.warning.main} />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Manage Access</Typography>
              <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "monospace" }}>{manageTarget?.email}</Typography>
            </Box>
          </Stack>
          <IconButton size="small" onClick={closeManage}><X size={16} /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 1 }}>
          {manageTarget?.resourceAccess?.length === 0 ? (
            <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic", py: 4, textAlign: "center" }}>
              No resources assigned yet.
            </Typography>
          ) : (
            <Stack spacing={2} mt={1}>
              {(manageTarget?.resourceAccess || []).map((ra: any) => {
                const rk = ra.resource?.resourceKey || ra.awsResource?.resourceKey;
                const rName = ra.resource?.name || ra.awsResource?.name;
                const awsRes = awsResources.find((r: any) => r.resourceKey === rk);
                const existingPolicies: string[] = editingPolicies[rk] ?? [];
                const availForThis: string[] = awsRes?.availablePolicyArns || [];
                const isActing = managing === rk;

                return (
                  <Paper key={ra.id} variant="outlined" sx={{ p: 2.5, borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                    <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2}>
                      <Box flex={1} minWidth={0}>
                        <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                          {awsRes ? <Server size={14} color={theme.palette.warning.main} /> : <Globe size={14} color={theme.palette.primary.main} />}
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>{rName || rk}</Typography>
                          <Chip label={awsRes ? "AWS" : "Web"} size="small" color={awsRes ? "warning" : "primary"} variant="outlined"
                            sx={{ fontSize: "0.55rem", fontWeight: 800, height: 18 }} />
                        </Stack>
                        <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary" }}>{rk}</Typography>

                        {/* Policy editor for AWS resources */}
                        {awsRes && availForThis.length > 0 && (
                          <Box mt={2}>
                            <Typography variant="caption" sx={{ fontWeight: 800, color: "text.secondary", letterSpacing: "0.08em", display: "block", mb: 1 }}>
                              SESSION POLICIES
                            </Typography>
                            <PolicyChecklist availablePolicies={availForThis} selected={existingPolicies}
                              onChange={(next) => setEditingPolicies((p) => ({ ...p, [rk]: next }))} />
                            {existingPolicies.length > 0 && (
                              <Stack direction="row" flexWrap="wrap" gap={0.5} mt={1}>
                                {existingPolicies.map((arn) => (
                                  <Chip key={arn} label={arn.split("/").pop()} size="small" color="warning" variant="outlined"
                                    onDelete={() => setEditingPolicies((p) => ({ ...p, [rk]: p[rk].filter((a) => a !== arn) }))}
                                    sx={{ fontFamily: "monospace", fontSize: "0.6rem", fontWeight: 700 }} />
                                ))}
                              </Stack>
                            )}
                          </Box>
                        )}
                        {awsRes && availForThis.length === 0 && (
                          <Typography variant="caption" sx={{ color: "warning.main", fontStyle: "italic", display: "block", mt: 1 }}>
                            No policies configured for this resource — this user can't launch it until policies are added.
                          </Typography>
                        )}
                        {awsRes && (
                          <Box mt={2}>
                            <Typography variant="caption" sx={{ fontWeight: 800, color: "text.secondary", letterSpacing: "0.08em", display: "block", mb: 1 }}>
                              SESSION NAME
                            </Typography>
                            <TextField fullWidth size="small" variant="outlined"
                              placeholder={awsRes.sessionName || manageTarget?.email || "session-name"}
                              value={editingSessionNames[rk] ?? ""}
                              onChange={(e) => setEditingSessionNames((p) => ({ ...p, [rk]: e.target.value }))}
                              helperText="2–32 chars: a-zA-Z0-9+=,.@_- · blank uses the resource default or the user's email"
                              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace', fontSize: '0.85rem' } }} />
                            <Button size="small" variant="contained" color="warning" disabled={isActing}
                              startIcon={isActing ? <CircularProgress size={12} /> : <ShieldCheck size={13} />}
                              onClick={() => handleUpdatePolicies(manageTarget.email, rk, availForThis.length > 0 ? existingPolicies : undefined, editingSessionNames[rk] ?? "")}
                              sx={{ mt: 1.5, fontWeight: 800, borderRadius: 2, fontSize: "0.7rem" }}>
                              {isActing ? "Saving…" : "Save"}
                            </Button>
                          </Box>
                        )}
                      </Box>

                      {/* Remove button */}
                      <Tooltip title="Revoke Access">
                        <IconButton size="small" disabled={isActing}
                          onClick={() => handleRemoveResource(manageTarget.email, rk)}
                          sx={{ bgcolor: alpha(theme.palette.error.main, 0.08), color: "error.main", "&:hover": { bgcolor: alpha(theme.palette.error.main, 0.18) }, flexShrink: 0 }}>
                          {isActing ? <CircularProgress size={14} color="error" /> : <Trash2 size={14} />}
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Paper>
                );
              })}
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeManage} variant="outlined" sx={{ borderRadius: 3, fontWeight: 700 }}>Done</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// ─── Audit Logs Panel ─────────────────────────────────────────────────────────

function AuditLogsPanel() {
  const theme = useTheme();
  const { user } = useApp();

  // Filters
  const [filterUser, setFilterUser] = useState("");
  const [filterOrg, setFilterOrg] = useState("");
  const [filterAction, setFilterAction] = useState("");
  const [filterOutcome, setFilterOutcome] = useState("");
  const [filterResource, setFilterResource] = useState("");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  // Data
  const [logs, setLogs] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  // Pagination
  const PAGE_SIZE = 50;
  const [page, setPage] = useState(0);

  // Organizations list for filter dropdown (super_admin only)
  const [organizations, setOrganizations] = useState<any[]>([]);

  useEffect(() => {
    if (user?.role === "super_admin") {
      fetch("/api/admin/organizations").then(r => r.json()).then(setOrganizations).catch(() => { });
    }
  }, [user]);

  const fetchLogs = async (resetPage = false) => {
    setLoading(true);
    setError(null);
    const currentPage = resetPage ? 0 : page;
    if (resetPage) setPage(0);

    const params = new URLSearchParams();
    if (filterUser) params.set("userId", filterUser);
    if (filterOrg) params.set("organizationId", filterOrg);
    if (filterAction) params.set("action", filterAction);
    if (filterOutcome) params.set("outcome", filterOutcome);
    if (filterResource) params.set("resourceKey", filterResource);
    if (filterFrom) params.set("dateFrom", new Date(filterFrom).toISOString());
    if (filterTo) params.set("dateTo", new Date(filterTo).toISOString());
    params.set("limit", String(PAGE_SIZE));
    params.set("offset", String(currentPage * PAGE_SIZE));

    try {
      const res = await fetch(`/api/admin/audit-logs?${params.toString()}`);
      if (!res.ok) throw new Error((await res.json()).error || "Failed to load audit logs");
      const data = await res.json();
      setLogs(data.logs);
      setTotal(data.total);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when page changes
  useEffect(() => { fetchLogs(); }, [page]);

  const outcomeColor = (outcome: string) => {
    if (outcome === "success") return "success";
    if (outcome === "failure") return "error";
    return "info";
  };

  const totalPages = Math.ceil(total / PAGE_SIZE);

  const ALL_ACTIONS = [
    "user_login", "user_logout", "app_open_attempt", "access_granted", "access_denied",
    "broker_session_created", "broker_session_ended", "vault_credential_fetched",
    "upstream_login_success", "upstream_login_failed", "one_time_token_issued",
    "one_time_token_failed", "redirect_url_issued",
    "aws_launch_attempt", "aws_secrets_loaded", "aws_secrets_failed",
    "aws_sts_success", "aws_sts_failed", "aws_signin_token_obtained",
    "aws_signin_token_failed", "aws_console_redirect_issued", "aws_entitlement_denied",
  ];

  return (
    <Box>
      {/* ── Filters ── */}
      <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 4, bgcolor: alpha(theme.palette.background.default, 0.6), border: `1px solid ${theme.palette.divider}` }}>
        <Typography variant="caption" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1, fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>
          <Filter size={14} /> FILTERS
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" sx={{ mb: 0.5, display: 'block', fontWeight: 700, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>USER ID</Typography>
            <TextField
              fullWidth size="small" variant="outlined"
              placeholder="Paste user ID…"
              value={filterUser}
              onChange={e => setFilterUser(e.target.value)}
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace', fontSize: '0.75rem' } }}
            />
          </Grid>

          {user?.role === "super_admin" && (
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="caption" sx={{ mb: 0.5, display: 'block', fontWeight: 700, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>ORGANIZATION</Typography>
              <FormControl fullWidth size="small">
                <Select value={filterOrg} onChange={e => setFilterOrg(e.target.value)} displayEmpty>
                  <MenuItem value=""><em>All organizations</em></MenuItem>
                  {organizations.map((org: any) => (
                    <MenuItem key={org.id} value={org.id}>{org.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          )}

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" sx={{ mb: 0.5, display: 'block', fontWeight: 700, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>ACTION</Typography>
            <FormControl fullWidth size="small">
              <Select value={filterAction} onChange={e => setFilterAction(e.target.value)} displayEmpty>
                <MenuItem value=""><em>All actions</em></MenuItem>
                {ALL_ACTIONS.map(a => <MenuItem key={a} value={a} sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>{a}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" sx={{ mb: 0.5, display: 'block', fontWeight: 700, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>OUTCOME</Typography>
            <FormControl fullWidth size="small">
              <Select value={filterOutcome} onChange={e => setFilterOutcome(e.target.value)} displayEmpty>
                <MenuItem value=""><em>All outcomes</em></MenuItem>
                <MenuItem value="success">✅ Success</MenuItem>
                <MenuItem value="failure">❌ Failure</MenuItem>
                <MenuItem value="info">ℹ️ Info</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" sx={{ mb: 0.5, display: 'block', fontWeight: 700, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>RESOURCE KEY</Typography>
            <TextField
              fullWidth size="small" variant="outlined"
              placeholder="e.g. aws-prod-ro"
              value={filterResource}
              onChange={e => setFilterResource(e.target.value)}
              sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace', fontSize: '0.75rem' } }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" sx={{ mb: 0.5, display: 'block', fontWeight: 700, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>FROM</Typography>
            <TextField
              fullWidth size="small" type="datetime-local"
              value={filterFrom}
              onChange={e => setFilterFrom(e.target.value)}
              sx={{ '& .MuiInputBase-input': { fontSize: '0.75rem' } }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" sx={{ mb: 0.5, display: 'block', fontWeight: 700, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>TO</Typography>
            <TextField
              fullWidth size="small" type="datetime-local"
              value={filterTo}
              onChange={e => setFilterTo(e.target.value)}
              sx={{ '& .MuiInputBase-input': { fontSize: '0.75rem' } }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex', alignItems: 'flex-end', gap: 1 }}>
            <Button
              fullWidth variant="contained" size="medium"
              onClick={() => fetchLogs(true)}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={14} /> : <Filter size={14} />}
              sx={{ height: 40, fontWeight: 800, fontSize: '0.7rem', letterSpacing: '0.05em' }}
            >
              APPLY
            </Button>
            <Button
              variant="outlined" size="medium"
              onClick={() => {
                setFilterUser(""); setFilterOrg(""); setFilterAction("");
                setFilterOutcome(""); setFilterResource(""); setFilterFrom(""); setFilterTo("");
                setTimeout(() => fetchLogs(true), 0);
              }}
              sx={{ height: 40, fontWeight: 800, fontSize: '0.7rem', minWidth: 80 }}
            >
              CLEAR
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* ── Summary bar ── */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700 }}>
          {total} event{total !== 1 ? "s" : ""} found
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton size="small" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
            <ChevronLeft size={16} />
          </IconButton>
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
            Page {page + 1} / {Math.max(totalPages, 1)}
          </Typography>
          <IconButton size="small" disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>
            <ChevronRight size={16} />
          </IconButton>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>{error}</Alert>
      )}

      {/* ── Table ── */}
      <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 4, border: `1px solid ${theme.palette.divider}`, bgcolor: alpha(theme.palette.background.paper, 0.5) }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: alpha(theme.palette.background.default, 0.8) }}>
              {["TIMESTAMP", "ACTION", "USER", "RESOURCE", "OUTCOME", "IP", "DETAILS"].map(h => (
                <TableCell key={h} sx={{ fontWeight: 800, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em', py: 1.5, whiteSpace: 'nowrap' }}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                  <CircularProgress size={24} />
                </TableCell>
              </TableRow>
            )}
            {!loading && logs.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 6, color: 'text.secondary', fontStyle: 'italic' }}>
                  No audit events found. Apply filters and click APPLY.
                </TableCell>
              </TableRow>
            )}
            {!loading && logs.map((log: any) => (
              <>
                <TableRow
                  key={log.id}
                  hover
                  onClick={() => setExpandedRow(expandedRow === log.id ? null : log.id)}
                  sx={{ cursor: 'pointer', '&:last-child td': { border: 0 } }}
                >
                  <TableCell sx={{ fontSize: '0.7rem', fontFamily: 'monospace', whiteSpace: 'nowrap', color: 'text.secondary' }}>
                    {new Date(log.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.7rem', fontFamily: 'monospace' }}>
                    <Chip
                      label={log.action}
                      size="small"
                      variant="outlined"
                      sx={{
                        fontSize: '0.6rem', fontWeight: 800, height: 20, letterSpacing: '0.03em', border: 'none',
                        bgcolor: log.action.startsWith('aws_') ? alpha(theme.palette.warning.main, 0.08) : alpha(theme.palette.primary.main, 0.06),
                        color: log.action.startsWith('aws_') ? theme.palette.warning.main : theme.palette.primary.main,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.7rem' }}>
                    {log.user ? (
                      <Box>
                        <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', lineHeight: 1.2 }}>{log.user.name || log.user.email}</Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>{log.user.email}</Typography>
                      </Box>
                    ) : (
                      <Typography variant="caption" sx={{ color: 'text.disabled', fontStyle: 'italic' }}>—</Typography>
                    )}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.7rem', fontFamily: 'monospace', color: log.resourceKey ? 'text.primary' : 'text.disabled' }}>
                    {log.resourceKey || "—"}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={log.outcome}
                      size="small"
                      color={outcomeColor(log.outcome) as any}
                      variant="filled"
                      sx={{ fontSize: '0.6rem', fontWeight: 800, height: 20 }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.65rem', fontFamily: 'monospace', color: 'text.secondary' }}>
                    {log.ipAddress || "—"}
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.65rem', color: log.details ? 'primary.main' : 'text.disabled' }}>
                    {log.details ? "▶ expand" : "—"}
                  </TableCell>
                </TableRow>
                {expandedRow === log.id && log.details && (
                  <TableRow key={`${log.id}-detail`}>
                    <TableCell colSpan={7} sx={{ p: 0, borderBottom: `1px solid ${theme.palette.divider}` }}>
                      <Box sx={{ bgcolor: alpha(theme.palette.background.default, 0.9), p: 3, m: 0 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', display: 'block', mb: 1, fontSize: '0.65rem', letterSpacing: '0.08em' }}>DETAILS</Typography>
                        <Box
                          component="pre"
                          sx={{
                            m: 0, p: 2, borderRadius: 2, overflow: 'auto', maxHeight: 200,
                            bgcolor: '#0d0d0f', color: '#a5d6a7',
                            fontSize: '0.72rem', fontFamily: 'monospace', lineHeight: 1.6,
                            border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                          }}
                        >
                          {JSON.stringify(log.details, null, 2)}
                        </Box>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Bottom pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 3 }}>
          <Button size="small" disabled={page === 0} onClick={() => setPage(p => p - 1)} startIcon={<ChevronLeft size={14} />} sx={{ fontWeight: 700 }}>Prev</Button>
          <Typography variant="caption" sx={{ fontWeight: 700 }}>Page {page + 1} of {totalPages}</Typography>
          <Button size="small" disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)} endIcon={<ChevronRight size={14} />} sx={{ fontWeight: 700 }}>Next</Button>
        </Box>
      )}
    </Box>
  );
}

export default function AdminPanel({ initialTab }: { initialTab?: number } = {}) {

  const [appTypeToggle, setAppTypeToggle] = useState<"web" | "aws">("web");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const theme = useTheme();
  const { user } = useApp();
  const isGlobalAdmin = user?.role === "admin" || user?.role === "super_admin";
  const hasOrgRoleEarly = (Object.values((user?.orgRoles || {}) as Record<string, string>)).some((r) => r === "admin" || r === "owner");
  const isResourceOwnerOnly = !isGlobalAdmin && !hasOrgRoleEarly && !!(user as any)?.isResourceOwner;
  // Director/pm who haven't created (or been added to) an org yet: only the
  // Organizations tab is relevant — that's where they create their first org.
  const isPureOrgCreator = !isGlobalAdmin && !hasOrgRoleEarly && !isResourceOwnerOnly && (user?.role === "director" || user?.role === "pm");
  const [activeTab, setActiveTab] = useState(initialTab ?? (isResourceOwnerOnly ? 5 : isPureOrgCreator ? 4 : 0));

  const [editingWebResource, setEditingWebResource] = useState<any>(null);
  const [editingAwsResource, setEditingAwsResource] = useState<any>(null);

  const handleSuccess = (msg: string) => {
    setMessage({ type: "success", text: msg });
    setTimeout(() => setMessage(null), 5000);
    setEditingWebResource(null);
    setEditingAwsResource(null);
  };

  const handleError = (text: string) => {
    setMessage({ text, type: "error" });
    setTimeout(() => setMessage(null), 5000);
  };

  const hasOrgRole = hasOrgRoleEarly;
  if (!isGlobalAdmin && !hasOrgRole && !isResourceOwnerOnly && !isPureOrgCreator) {
    return (
      <Container maxWidth="sm" sx={{ mt: 10 }}>
        <Paper elevation={1} sx={{ p: 6, textAlign: 'center', borderRadius: 6, bgcolor: alpha(theme.palette.error.main, 0.05), border: `1px solid ${alpha(theme.palette.error.main, 0.1)}` }}>
          <AlertCircle size={48} color={theme.palette.error.main} style={{ margin: '0 auto 24px' }} />
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Access Forbidden</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>Administrative credentials are required to modify cluster state.</Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Box sx={{ maxWidth: '1200px', mx: 'auto', py: 2 }}>
      <Box sx={{ mb: 6, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'flex-start', md: 'flex-end' }, justifyContent: 'space-between', gap: 4, borderBottom: `1px solid ${theme.palette.divider}`, pb: 4 }}>
        <Box>
          <Typography variant="h2" sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Database size={32} color={theme.palette.primary.main} /> Console Control
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 1 }}>Provision connectivity endpoints and manage access controls.</Typography>
        </Box>

        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTabs-indicator': { height: 4, borderRadius: '4px 4px 0 0' },
            '& .MuiTab-root': { fontWeight: 800, fontSize: '0.7rem', letterSpacing: '0.05em', px: 2, minWidth: 'auto' }
          }}
        >
          {!isResourceOwnerOnly && !isPureOrgCreator && <Tab icon={<Rocket size={18} />} iconPosition="start" label="PROVISION" value={0} />}
          {!isResourceOwnerOnly && !isPureOrgCreator && <Tab icon={<Combine size={18} />} iconPosition="start" label="RESOURCES" value={1} />}
          {!isResourceOwnerOnly && !isPureOrgCreator && <Tab icon={<Users size={18} />} iconPosition="start" label="IDENTITIES" value={2} />}
          {isGlobalAdmin && <Tab icon={<ClipboardList size={18} />} iconPosition="start" label="AUDIT LOGS" value={3} />}
          {!isResourceOwnerOnly && <Tab icon={<Building2 size={18} />} iconPosition="start" label="ORGANIZATIONS" value={4} />}
          <Tab icon={<KeyRound size={18} />} iconPosition="start" label="CREDENTIAL VAULT" value={5} />
          <Tab icon={<ShieldEllipsis size={18} />} iconPosition="start" label="2FA VAULT" value={6} />
          <Tab icon={<Send size={18} />} iconPosition="start" label="REQUESTS" value={7} />
        </Tabs>
      </Box>

      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: "auto", marginBottom: 32 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
          >
            <Alert
              severity={message.type}
              variant="outlined"
              icon={message.type === 'success' ? <ShieldCheck size={20} /> : <AlertCircle size={20} />}
              sx={{ borderRadius: 4, fontWeight: 700, bgcolor: alpha(message.type === 'success' ? theme.palette.success.main : theme.palette.error.main, 0.05) }}
            >
              {message.text}
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      <Paper
        elevation={1}
        sx={{
          p: { xs: 4, md: 6 },
          borderRadius: 8,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: alpha(theme.palette.background.paper, 0.4),
          backdropFilter: 'blur(20px)',
        }}
      >
        <Box sx={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 70%)`, pointerEvents: 'none' }} />

        {activeTab === 0 && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 6, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
              <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', display: 'flex', alignItems: 'center', gap: 1.5, letterSpacing: '0.1em' }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />
                NEW HANDSHAKE TOPOLOGY
              </Typography>

              <Tabs
                value={appTypeToggle}
                onChange={(_, v) => setAppTypeToggle(v)}
                sx={{ minHeight: 36, '& .MuiTab-root': { minHeight: 36, py: 1, borderRadius: 2 } }}
              >
                <Tab value="web" label="PROXY SERVICE" sx={{ fontWeight: 800, fontSize: '0.7rem' }} />
                <Tab value="aws" label="AWS CONSOLE" sx={{ fontWeight: 800, fontSize: '0.7rem' }} />
              </Tabs>
            </Box>

            {appTypeToggle === "web" ? (
              <AppForm onSuccess={handleSuccess} onError={handleError} />
            ) : (
              <AwsResourceForm onSuccess={handleSuccess} onError={handleError} />
            )}
          </motion.div>
        )}

        {activeTab === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {editingWebResource ? (
              <Box>
                <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'primary.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
                  <Eye size={18} /> Modify Proxy Topology
                </Typography>
                <AppForm
                  initialData={editingWebResource}
                  onSuccess={handleSuccess}
                  onError={handleError}
                  onCancelEdit={() => setEditingWebResource(null)}
                />
              </Box>
            ) : editingAwsResource ? (
              <Box>
                <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'warning.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
                  <Eye size={18} /> Modify AWS Infrastructure
                </Typography>
                <AwsResourceForm
                  initialData={editingAwsResource}
                  onSuccess={handleSuccess}
                  onError={handleError}
                  onCancelEdit={() => setEditingAwsResource(null)}
                />
              </Box>
            ) : (
              <AdminResourcesList
                onEditWeb={(res) => setEditingWebResource(res)}
                onEditAws={(res) => setEditingAwsResource(res)}
                onSuccess={handleSuccess}
                onError={handleError}
              />
            )}
          </motion.div>
        )}

        {activeTab === 2 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <Stack spacing={8}>
              {/* ── All Users Table ── */}
              <Box>
                <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'primary.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
                  <Users size={16} /> All Users
                </Typography>
                <UsersPanel onSuccess={handleSuccess} onError={handleError} />
              </Box>
            </Stack>
          </motion.div>
        )}

        {activeTab === 3 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <Box>
              <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'primary.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
                <ClipboardList size={16} /> Security Audit Trail
              </Typography>
              <AuditLogsPanel />
            </Box>
          </motion.div>
        )}

        {activeTab === 4 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <OrganizationsPanel onSuccess={handleSuccess} onError={handleError} />
          </motion.div>
        )}

        {activeTab === 5 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <Box>
              <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'primary.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
                <KeyRound size={16} /> Credential Vault
              </Typography>
              <CredentialVaultPanel onSuccess={handleSuccess} onError={handleError} />
            </Box>
          </motion.div>
        )}

        {activeTab === 6 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <Box>
              <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'primary.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
                <ShieldEllipsis size={16} /> 2FA Vault
              </Typography>
              <TwoFactorVaultPanel onSuccess={handleSuccess} onError={handleError} />
            </Box>
          </motion.div>
        )}

        {activeTab === 7 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <Box>
              <Typography variant="caption" sx={{ mb: 6, pb: 2, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 800, color: 'primary.main', borderBottom: `1px solid ${theme.palette.divider}`, textTransform: 'uppercase' }}>
                <Send size={16} /> Vault Requests
              </Typography>
              <VaultRequestsPanel onSuccess={handleSuccess} onError={handleError} />
            </Box>
          </motion.div>
        )}
      </Paper>

      <Grid container spacing={3} sx={{ mt: 5 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 4, borderRadius: 5, bgcolor: alpha(theme.palette.background.paper, 0.4), transition: 'border-color 0.3s', '&:hover': { borderColor: alpha(theme.palette.primary.main, 0.2) } }}>
            <Typography variant="caption" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1.5, fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>
              <KeyRound size={16} /> CREDENTIAL VAULT
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', fontWeight: 600, lineHeight: 1.6 }}>
              Handshake endpoints rely on matching entries in the secure KeyStore. Ensure downstream service accounts are provisioned before deploying topology updates.
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 4, borderRadius: 5, bgcolor: alpha(theme.palette.background.paper, 0.4), transition: 'border-color 0.3s', '&:hover': { borderColor: alpha(theme.palette.primary.main, 0.2) } }}>
            <Typography variant="caption" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1.5, fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>
              <ShieldCheck size={16} /> CLUSTER WILDCARDS
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', fontWeight: 600, lineHeight: 1.6 }}>
              Administrators can attach the wildcard key <code style={{ color: theme.palette.primary.light, background: '#18181b', padding: '2px 6px', borderRadius: 4 }}>*</code> to any identity for immediate full-topology access, bypassing standard ACL constraints.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
