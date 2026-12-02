import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/**
 * All Of CredentialProviderIntegrationDTO, AzureEntraFederationCredentialProviderIntegrationDTO.
 */
export type AzureEntraFederationCredentialProviderIntegrationDto = {
  type?: string;
  externalId?: string;
  /** Name of the Entity */
  name: string;
  /** Description of the Entity */
  description?: string | null;
  /** True/False value that determines if this entity is Active or Disabled */
  isActive: boolean;
  tags?: TagDto[] | null;
  createdAt?: Date;
  modifiedAt?: Date | null;
  createdBy?: string | null;
  modifiedBy?: string | null;
  /** ID of the Resource Set in which this Access Entity exists */
  resourceSet: string;
  tokenExpiration?: Date | null;
  lastOperationTimestamp?: Date | null;
  status?: string | null;
  errorMessage?: string | null;
  /** Audience of the federated OIDC token to authenticate against Azure Entra ID */
  audience: string;
  /** Subject of the federated OIDC token to authenticate against Azure Entra ID */
  subject: string;
  /** Tenant ID of the Azure Entra ID to authenticate against Azure Key Vault */
  azureTenant: string;
  /** Client ID of the Azure application to authenticate against Azure Key Vault */
  clientId: string;
  /** Name of the Azure Key Vault to fetch secrets from */
  keyVaultName: string;
  /**
   * Indicates whether to fetch and populate the names of secrets on Azure Key Vault Value
   * Credential Provider UI
   */
  fetchSecretNames?: boolean;
};

const azureEntraFederationCredentialProviderIntegrationDtoProperties: s.Shape<AzureEntraFederationCredentialProviderIntegrationDto> =
  {
    type: s.optional(s.string()),
    externalId: s.optional(s.string()),
    name: s.string(),
    description: s.optionalNullable(s.string()),
    isActive: s.boolean(),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
    createdAt: s.optional(s.dateTime()),
    modifiedAt: s.optionalNullable(s.dateTime()),
    createdBy: s.optionalNullable(s.string()),
    modifiedBy: s.optionalNullable(s.string()),
    resourceSet: s.string(),
    tokenExpiration: s.optionalNullable(s.dateTime()),
    lastOperationTimestamp: s.optionalNullable(s.dateTime()),
    status: s.optionalNullable(s.string()),
    errorMessage: s.optionalNullable(s.string()),
    audience: s.string(),
    subject: s.string(),
    azureTenant: s.string(),
    clientId: s.string(),
    keyVaultName: s.string(),
    fetchSecretNames: s.optional(s.boolean()),
  };

export const azureEntraFederationCredentialProviderIntegrationDtoInternalSchema: Schema<AzureEntraFederationCredentialProviderIntegrationDto> =
  s.object<AzureEntraFederationCredentialProviderIntegrationDto>(
    azureEntraFederationCredentialProviderIntegrationDtoProperties,
  );

export const azureEntraFederationCredentialProviderIntegrationDtoSchema: Schema<AzureEntraFederationCredentialProviderIntegrationDto> =
  s.lazySchema(() =>
    s.object<AzureEntraFederationCredentialProviderIntegrationDto>({
      ...azureEntraFederationCredentialProviderIntegrationDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      audience: s.string().check(s.minLength(1), s.pattern("^\\S+$")),
      subject: s.string().check(s.minLength(1)),
      azureTenant: s
        .string()
        .check(s.minLength(1), s.pattern("^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$")),
      clientId: s
        .string()
        .check(s.minLength(1), s.pattern("^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$")),
      keyVaultName: s
        .string()
        .check(s.minLength(1), s.pattern("^[a-zA-Z](?!.*--)[a-zA-Z0-9-]{1,22}[a-zA-Z0-9]$")),
    }),
  );
