import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  cpAwsStsV2DtoInternalSchema,
  cpAwsStsV2DtoSchema,
  type CpAwsStsV2Dto,
} from "../cp-aws-sts-v2-dto.js";
import {
  cpGitLabManagedAccountDtoInternalSchema,
  cpGitLabManagedAccountDtoSchema,
  type CpGitLabManagedAccountDto,
} from "../cp-git-lab-managed-account-dto.js";
import {
  cpTypeAembitAccessTokenV2DtoInternalSchema,
  cpTypeAembitAccessTokenV2DtoSchema,
  type CpTypeAembitAccessTokenV2Dto,
} from "../cp-type-aembit-access-token-v2-dto.js";
import {
  cpTypeApiKeyUiv2DtoInternalSchema,
  cpTypeApiKeyUiv2DtoSchema,
  type CpTypeApiKeyUiv2Dto,
} from "../cp-type-api-key-uiv2-dto.js";
import {
  cpTypeAzureEntraFederationV2DtoInternalSchema,
  cpTypeAzureEntraFederationV2DtoSchema,
  type CpTypeAzureEntraFederationV2Dto,
} from "../cp-type-azure-entra-federation-v2-dto.js";
import {
  cpTypeAzureKeyVaultValueDtoInternalSchema,
  cpTypeAzureKeyVaultValueDtoSchema,
  type CpTypeAzureKeyVaultValueDto,
} from "../cp-type-azure-key-vault-value-dto.js";
import {
  cpTypeClaudeWifV2DtoInternalSchema,
  cpTypeClaudeWifV2DtoSchema,
  type CpTypeClaudeWifV2Dto,
} from "../cp-type-claude-wif-v2-dto.js";
import {
  cpTypeGoogleWorkflowIdFederationV2DtoInternalSchema,
  cpTypeGoogleWorkflowIdFederationV2DtoSchema,
  type CpTypeGoogleWorkflowIdFederationV2Dto,
} from "../cp-type-google-workflow-id-federation-v2-dto.js";
import {
  cpTypeJwtTokenV2DtoInternalSchema,
  cpTypeJwtTokenV2DtoSchema,
  type CpTypeJwtTokenV2Dto,
} from "../cp-type-jwt-token-v2-dto.js";
import {
  cpTypeOAuth2AuthorizationCodeUiv2DtoInternalSchema,
  cpTypeOAuth2AuthorizationCodeUiv2DtoSchema,
  type CpTypeOAuth2AuthorizationCodeUiv2Dto,
} from "../cp-type-oauth2-authorization-code-uiv2-dto.js";
import {
  cpTypeOAuth2ClientCredentialsUiv2DtoInternalSchema,
  cpTypeOAuth2ClientCredentialsUiv2DtoSchema,
  type CpTypeOAuth2ClientCredentialsUiv2Dto,
} from "../cp-type-oauth2-client-credentials-uiv2-dto.js";
import {
  cpTypeOpenAiWifV2DtoInternalSchema,
  cpTypeOpenAiWifV2DtoSchema,
  type CpTypeOpenAiWifV2Dto,
} from "../cp-type-open-ai-wif-v2-dto.js";
import {
  cpTypeUsernamePasswordUiv2DtoInternalSchema,
  cpTypeUsernamePasswordUiv2DtoSchema,
  type CpTypeUsernamePasswordUiv2Dto,
} from "../cp-type-username-password-uiv2-dto.js";
import {
  cpTypeVaultClientTokenV2DtoInternalSchema,
  cpTypeVaultClientTokenV2DtoSchema,
  type CpTypeVaultClientTokenV2Dto,
} from "../cp-type-vault-client-token-v2-dto.js";
import {
  credentialProviderV2DtoInternalSchema,
  credentialProviderV2DtoSchema,
  type CredentialProviderV2Dto,
} from "./credential-provider-v2-dto.js";

export type ApiV2CredentialProvidersResponse =
  | CpTypeVaultClientTokenV2Dto
  | CpTypeAzureEntraFederationV2Dto
  | CpTypeJwtTokenV2Dto
  | CpTypeClaudeWifV2Dto
  | CpTypeOAuth2AuthorizationCodeUiv2Dto
  | CpTypeAembitAccessTokenV2Dto
  | CpGitLabManagedAccountDto
  | CpTypeGoogleWorkflowIdFederationV2Dto
  | CpTypeOAuth2ClientCredentialsUiv2Dto
  | CpTypeOpenAiWifV2Dto
  | CpTypeUsernamePasswordUiv2Dto
  | CpTypeApiKeyUiv2Dto
  | CpAwsStsV2Dto
  | CpTypeAzureKeyVaultValueDto
  | CredentialProviderV2Dto;

export const apiV2CredentialProvidersResponseInternalSchema: Schema<ApiV2CredentialProvidersResponse> =
  s.of<ApiV2CredentialProvidersResponse>(
    s.union([
      s.lazy(() => cpTypeVaultClientTokenV2DtoInternalSchema),
      s.lazy(() => cpTypeAzureEntraFederationV2DtoInternalSchema),
      s.lazy(() => cpTypeJwtTokenV2DtoInternalSchema),
      s.lazy(() => cpTypeClaudeWifV2DtoInternalSchema),
      s.lazy(() => cpTypeOAuth2AuthorizationCodeUiv2DtoInternalSchema),
      s.lazy(() => cpTypeAembitAccessTokenV2DtoInternalSchema),
      s.lazy(() => cpGitLabManagedAccountDtoInternalSchema),
      s.lazy(() => cpTypeGoogleWorkflowIdFederationV2DtoInternalSchema),
      s.lazy(() => cpTypeOAuth2ClientCredentialsUiv2DtoInternalSchema),
      s.lazy(() => cpTypeOpenAiWifV2DtoInternalSchema),
      s.lazy(() => cpTypeUsernamePasswordUiv2DtoInternalSchema),
      s.lazy(() => cpTypeApiKeyUiv2DtoInternalSchema),
      s.lazy(() => cpAwsStsV2DtoInternalSchema),
      s.lazy(() => cpTypeAzureKeyVaultValueDtoInternalSchema),
      s.lazy(() => credentialProviderV2DtoInternalSchema),
    ]),
  );

export const apiV2CredentialProvidersResponseSchema: Schema<ApiV2CredentialProvidersResponse> = s.lazySchema(
  () =>
    s.of<ApiV2CredentialProvidersResponse>(
      s.union([
        s.lazy(() => cpTypeVaultClientTokenV2DtoSchema),
        s.lazy(() => cpTypeAzureEntraFederationV2DtoSchema),
        s.lazy(() => cpTypeJwtTokenV2DtoSchema),
        s.lazy(() => cpTypeClaudeWifV2DtoSchema),
        s.lazy(() => cpTypeOAuth2AuthorizationCodeUiv2DtoSchema),
        s.lazy(() => cpTypeAembitAccessTokenV2DtoSchema),
        s.lazy(() => cpGitLabManagedAccountDtoSchema),
        s.lazy(() => cpTypeGoogleWorkflowIdFederationV2DtoSchema),
        s.lazy(() => cpTypeOAuth2ClientCredentialsUiv2DtoSchema),
        s.lazy(() => cpTypeOpenAiWifV2DtoSchema),
        s.lazy(() => cpTypeUsernamePasswordUiv2DtoSchema),
        s.lazy(() => cpTypeApiKeyUiv2DtoSchema),
        s.lazy(() => cpAwsStsV2DtoSchema),
        s.lazy(() => cpTypeAzureKeyVaultValueDtoSchema),
        s.lazy(() => credentialProviderV2DtoSchema),
      ]),
    ),
);
