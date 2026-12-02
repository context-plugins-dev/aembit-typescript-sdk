import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CredentialProviderIntegrationType = {
  GitLab: "GitLab",
  AwsIamRole: "AwsIamRole",
  AzureEntraFederation: "AzureEntraFederation",
} as const;
export type CredentialProviderIntegrationType =
  | (typeof CredentialProviderIntegrationType)[keyof typeof CredentialProviderIntegrationType]
  | (string & {});

export const credentialProviderIntegrationTypeSchema: EnumSchema<CredentialProviderIntegrationType> =
  s.enumOf<CredentialProviderIntegrationType>(CredentialProviderIntegrationType);
