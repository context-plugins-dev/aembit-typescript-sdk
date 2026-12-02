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

export type CredentialProviderV2Dto =
  | (CpGitLabManagedAccountDto & { type: "gitlab-managed-account" })
  | (CpTypeOAuth2ClientCredentialsUiv2Dto & { type: "oauth-client-credential" })
  | (CpTypeAembitAccessTokenV2Dto & { type: "aembit-access-token" })
  | (CpTypeAzureKeyVaultValueDto & { type: "azure-key-vault-value" })
  | (CpTypeGoogleWorkflowIdFederationV2Dto & { type: "gcp-identity-federation" })
  | (CpTypeVaultClientTokenV2Dto & { type: "vaultClientToken" })
  | (CpTypeClaudeWifV2Dto & { type: "claude-wif" })
  | (CpTypeOAuth2AuthorizationCodeUiv2Dto & { type: "oauth-authorization-code" })
  | (CpTypeJwtTokenV2Dto & { type: "signed-jwt" })
  | (CpTypeUsernamePasswordUiv2Dto & { type: "username-password" })
  | (CpTypeOpenAiWifV2Dto & { type: "openai-wif" })
  | (CpAwsStsV2Dto & { type: "aws-sts-oidc" })
  | (CpTypeApiKeyUiv2Dto & { type: "apikey" })
  | (CpTypeAzureEntraFederationV2Dto & { type: "azure-entra-federation" });

export const credentialProviderV2DtoInternalSchema: Schema<CredentialProviderV2Dto> =
  s.discriminatedUnion<CredentialProviderV2Dto>("type", {
    "gitlab-managed-account": cpGitLabManagedAccountDtoInternalSchema,
    "oauth-client-credential": cpTypeOAuth2ClientCredentialsUiv2DtoInternalSchema,
    "aembit-access-token": cpTypeAembitAccessTokenV2DtoInternalSchema,
    "azure-key-vault-value": cpTypeAzureKeyVaultValueDtoInternalSchema,
    "gcp-identity-federation": cpTypeGoogleWorkflowIdFederationV2DtoInternalSchema,
    vaultClientToken: cpTypeVaultClientTokenV2DtoInternalSchema,
    "claude-wif": cpTypeClaudeWifV2DtoInternalSchema,
    "oauth-authorization-code": cpTypeOAuth2AuthorizationCodeUiv2DtoInternalSchema,
    "signed-jwt": cpTypeJwtTokenV2DtoInternalSchema,
    "username-password": cpTypeUsernamePasswordUiv2DtoInternalSchema,
    "openai-wif": cpTypeOpenAiWifV2DtoInternalSchema,
    "aws-sts-oidc": cpAwsStsV2DtoInternalSchema,
    apikey: cpTypeApiKeyUiv2DtoInternalSchema,
    "azure-entra-federation": cpTypeAzureEntraFederationV2DtoInternalSchema,
  });

export const credentialProviderV2DtoSchema: Schema<CredentialProviderV2Dto> = s.lazySchema(() =>
  s.discriminatedUnion<CredentialProviderV2Dto>("type", {
    "gitlab-managed-account": cpGitLabManagedAccountDtoSchema,
    "oauth-client-credential": cpTypeOAuth2ClientCredentialsUiv2DtoSchema,
    "aembit-access-token": cpTypeAembitAccessTokenV2DtoSchema,
    "azure-key-vault-value": cpTypeAzureKeyVaultValueDtoSchema,
    "gcp-identity-federation": cpTypeGoogleWorkflowIdFederationV2DtoSchema,
    vaultClientToken: cpTypeVaultClientTokenV2DtoSchema,
    "claude-wif": cpTypeClaudeWifV2DtoSchema,
    "oauth-authorization-code": cpTypeOAuth2AuthorizationCodeUiv2DtoSchema,
    "signed-jwt": cpTypeJwtTokenV2DtoSchema,
    "username-password": cpTypeUsernamePasswordUiv2DtoSchema,
    "openai-wif": cpTypeOpenAiWifV2DtoSchema,
    "aws-sts-oidc": cpAwsStsV2DtoSchema,
    apikey: cpTypeApiKeyUiv2DtoSchema,
    "azure-entra-federation": cpTypeAzureEntraFederationV2DtoSchema,
  }),
);
