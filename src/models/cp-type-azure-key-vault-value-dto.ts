import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeAzureKeyVaultValueDTO. */
export type CpTypeAzureKeyVaultValueDto = {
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
  lifetimeTimeSpanSeconds?: number;
  lifetimeExpiration?: Date | null;
  /** Access Policies associated with this Credential Provider */
  accessPolicyCount?: number;
  /**
   * The first secret. Used when specifying a single key or a key representing a username when
   * working with a username/password pair.
   */
  secretName1?: string | null;
  /**
   * The second secret. Used when specifying a password when working with a username/password pair.
   */
  secretName2?: string | null;
  /**
   * ID of the Azure Entra Federation Credential Provider Integration with which this Azure Key
   * Vault Value Credential is associated
   */
  credentialProviderIntegrationExternalId: string;
  /** Indicates if the Azure Key Vault Value Credential should be accessed over a private network */
  privateNetworkAccess?: boolean;
};

const cpTypeAzureKeyVaultValueDtoProperties: s.Shape<CpTypeAzureKeyVaultValueDto> = {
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
  lifetimeTimeSpanSeconds: s.optional(s.int()),
  lifetimeExpiration: s.optionalNullable(s.dateTime()),
  accessPolicyCount: s.optional(s.int()),
  secretName1: s.optionalNullable(s.string()),
  secretName2: s.optionalNullable(s.string()),
  credentialProviderIntegrationExternalId: s.string(),
  privateNetworkAccess: s.optional(s.boolean()),
};

export const cpTypeAzureKeyVaultValueDtoInternalSchema: Schema<CpTypeAzureKeyVaultValueDto> =
  s.object<CpTypeAzureKeyVaultValueDto>(cpTypeAzureKeyVaultValueDtoProperties);

export const cpTypeAzureKeyVaultValueDtoSchema: Schema<CpTypeAzureKeyVaultValueDto> = s.lazySchema(() =>
  s.object<CpTypeAzureKeyVaultValueDto>({
    ...cpTypeAzureKeyVaultValueDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
