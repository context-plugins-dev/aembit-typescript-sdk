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
import {
  credentialProviderIntegrationDtoInternalSchema,
  credentialProviderIntegrationDtoSchema,
  type CredentialProviderIntegrationDto,
} from "./credential-provider-integration-dto.js";

/** Individual Credential Provider Integration */
export type ApiV1CredentialIntegrationsResponse =
  | CredentialProviderIntegrationDto
  | GitLabCredentialProviderIntegrationDto
  | AwsIamRoleCpiDto
  | AzureEntraFederationCredentialProviderIntegrationDto;

export const apiV1CredentialIntegrationsResponseInternalSchema: Schema<ApiV1CredentialIntegrationsResponse> =
  s.of<ApiV1CredentialIntegrationsResponse>(
    s.union([
      s.lazy(() => credentialProviderIntegrationDtoInternalSchema),
      s.lazy(() => gitLabCredentialProviderIntegrationDtoInternalSchema),
      s.lazy(() => awsIamRoleCpiDtoInternalSchema),
      s.lazy(() => azureEntraFederationCredentialProviderIntegrationDtoInternalSchema),
    ]),
  );

export const apiV1CredentialIntegrationsResponseSchema: Schema<ApiV1CredentialIntegrationsResponse> =
  s.lazySchema(() =>
    s.of<ApiV1CredentialIntegrationsResponse>(
      s.union([
        s.lazy(() => credentialProviderIntegrationDtoSchema),
        s.lazy(() => gitLabCredentialProviderIntegrationDtoSchema),
        s.lazy(() => awsIamRoleCpiDtoSchema),
        s.lazy(() => azureEntraFederationCredentialProviderIntegrationDtoSchema),
      ]),
    ),
  );
