import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { jwtClaimDtoSchema, type JwtClaimDto } from "./jwt-claim-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeVaultClientTokenV2DTO. */
export type CpTypeVaultClientTokenV2Dto = {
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
  /** Issuer of the Access Token */
  issuer: string;
  /** Subject of the Access Token */
  subject: string;
  /** Subject type, Accepted values: 'literal', 'dynamic' */
  subjectType?: string | null;
  /** Access Token(used for authentication against vault OIDC provider) Lifetime in seconds */
  lifetime: number;
  /** Custom Claims that are added to the Access Token */
  customClaimNames?: JwtClaimDto[] | null;
  /** Vault host */
  vaultHost: string;
  /** Tls enabled/disabled when connecting to the vault instance */
  tls?: boolean;
  /** Port number for connecting to the vault instance */
  port: number;
  /** Vault authentication path */
  authenticationPath: string;
  /** Namespace to be used when connecting to the vault instance */
  namespace?: string | null;
  /** User role to be used when connecting to the vault instance */
  role?: string | null;
  /**
   * Forwarding configuration for the vault request. Accepted values: '', 'conditional',
   * 'unconditional'
   */
  forwardingConfig?: string | null;
  /** Specifies whether the Vault instance is accessible over a private network */
  privateNetworkAccess?: boolean;
};

const cpTypeVaultClientTokenV2DtoProperties: s.Shape<CpTypeVaultClientTokenV2Dto> = {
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
  issuer: s.string(),
  subject: s.string(),
  subjectType: s.optionalNullable(s.string()),
  lifetime: s.int(),
  customClaimNames: s.optionalNullable(s.array(s.lazy(() => jwtClaimDtoSchema))),
  vaultHost: s.string(),
  tls: s.optional(s.boolean()),
  port: s.int(),
  authenticationPath: s.string(),
  namespace: s.optionalNullable(s.string()),
  role: s.optionalNullable(s.string()),
  forwardingConfig: s.optionalNullable(s.string()),
  privateNetworkAccess: s.optional(s.boolean()),
};

export const cpTypeVaultClientTokenV2DtoInternalSchema: Schema<CpTypeVaultClientTokenV2Dto> =
  s.object<CpTypeVaultClientTokenV2Dto>(cpTypeVaultClientTokenV2DtoProperties);

export const cpTypeVaultClientTokenV2DtoSchema: Schema<CpTypeVaultClientTokenV2Dto> = s.lazySchema(() =>
  s.object<CpTypeVaultClientTokenV2Dto>({
    ...cpTypeVaultClientTokenV2DtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    issuer: s.string().check(s.minLength(1)),
    subject: s.string().check(s.minLength(1)),
    vaultHost: s.string().check(s.minLength(1)),
    port: s.int().check(s.gte(1), s.lte(65535)),
    authenticationPath: s.string().check(s.minLength(1)),
  }),
);
