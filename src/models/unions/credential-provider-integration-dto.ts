import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  awsIamRoleCpiDtoInternalSchema,
  awsIamRoleCpiDtoSchema,
  type AwsIamRoleCpiDto,
} from "../aws-iam-role-cpi-dto.js";
import {
  azureEntraFederationCredentialProviderIntegrationDtoInternalSchema,
  azureEntraFederationCredentialProviderIntegrationDtoSchema,
  type AzureEntraFederationCredentialProviderIntegrationDto,
} from "../azure-entra-federation-credential-provider-integration-dto.js";
import {
  gitLabCredentialProviderIntegrationDtoInternalSchema,
  gitLabCredentialProviderIntegrationDtoSchema,
  type GitLabCredentialProviderIntegrationDto,
} from "../git-lab-credential-provider-integration-dto.js";

/** Individual Credential Provider Integration */
export type CredentialProviderIntegrationDto =
  | (AzureEntraFederationCredentialProviderIntegrationDto & { type: "AzureEntraFederation" })
  | (AwsIamRoleCpiDto & { type: "AwsIamRole" })
  | (GitLabCredentialProviderIntegrationDto & { type: "GitLab" });

export const credentialProviderIntegrationDtoInternalSchema: Schema<CredentialProviderIntegrationDto> =
  s.discriminatedUnion<CredentialProviderIntegrationDto>("type", {
    AzureEntraFederation: azureEntraFederationCredentialProviderIntegrationDtoInternalSchema,
    AwsIamRole: awsIamRoleCpiDtoInternalSchema,
    GitLab: gitLabCredentialProviderIntegrationDtoInternalSchema,
  });

export const credentialProviderIntegrationDtoSchema: Schema<CredentialProviderIntegrationDto> = s.lazySchema(
  () =>
    s.discriminatedUnion<CredentialProviderIntegrationDto>("type", {
      AzureEntraFederation: azureEntraFederationCredentialProviderIntegrationDtoSchema,
      AwsIamRole: awsIamRoleCpiDtoSchema,
      GitLab: gitLabCredentialProviderIntegrationDtoSchema,
    }),
);
