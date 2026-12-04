import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { publicKeyValidationDtoSchema, type PublicKeyValidationDto } from "./public-key-validation-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import {
  trustProviderMatchRuleDtoInternalSchema,
  trustProviderMatchRuleDtoSchema,
  type TrustProviderMatchRuleDto,
} from "./trust-provider-match-rule-dto.js";

/** Trust Provider of the Agent Controller used for attested authentication */
export type TrustProviderDtoAgentControllerDto = {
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
  /** Trust Provider Id */
  id?: number;
  /** Trust Provider Type */
  provider: string;
  /** Trust Provider Match Rules */
  matchRules?: TrustProviderMatchRuleDto[] | null;
  /** Trust Provider Certificate or Public Key for cryptographic attestation */
  certificate?: string | null;
  /** Jwks Content for cryptographic attestation */
  jwks?: string | null;
  /** Response to a request for Public Key Validation */
  publicKeyValidation?: PublicKeyValidationDto;
  /** OIDC URL to use for retrieving JWKS Public Keys */
  oidcUrl?: string | null;
  /** PEM Input Type */
  pemType?: string | null;
  /** Access Policies associated with this Trust Provider */
  accessPolicyCount?: number;
  /** Agent Controllers associated with this Trust Provider */
  agentControllersCount?: number;
  /** Agent Controller IDs associated with this Trust Provider */
  agentControllerIds?: string[] | null;
  isAembitTenantOidcToken?: boolean;
  /** Metadata URL of the remote SSO Identity Provider */
  metadataUrl?: string | null;
  /** Metadata XML content of the remote SSO Identity Provider */
  metadataXml?: string | null;
};

const trustProviderDtoAgentControllerDtoProperties: s.Shape<TrustProviderDtoAgentControllerDto> = {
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
  id: s.optional(s.int()),
  provider: s.string(),
  matchRules: s.optionalNullable(s.array(s.lazy(() => trustProviderMatchRuleDtoInternalSchema))),
  certificate: s.optionalNullable(s.string()),
  jwks: s.optionalNullable(s.string()),
  publicKeyValidation: s.optional(s.lazy(() => publicKeyValidationDtoSchema)),
  oidcUrl: s.optionalNullable(s.string()),
  pemType: s.optionalNullable(s.string()),
  accessPolicyCount: s.optional(s.int()),
  agentControllersCount: s.optional(s.int()),
  agentControllerIds: s.optionalNullable(s.array(s.string())),
  isAembitTenantOidcToken: s.optional(s.boolean()),
  metadataUrl: s.optionalNullable(s.string()),
  metadataXml: s.optionalNullable(s.string()),
};

export const trustProviderDtoAgentControllerDtoInternalSchema: Schema<TrustProviderDtoAgentControllerDto> =
  s.object<TrustProviderDtoAgentControllerDto>(trustProviderDtoAgentControllerDtoProperties);

export const trustProviderDtoAgentControllerDtoSchema: Schema<TrustProviderDtoAgentControllerDto> =
  s.lazySchema(() =>
    s.object<TrustProviderDtoAgentControllerDto>({
      ...trustProviderDtoAgentControllerDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      provider: s.string().check(s.minLength(1)),
      matchRules: s.optionalNullable(s.array(s.lazy(() => trustProviderMatchRuleDtoSchema))),
      metadataUrl: s.optionalNullable(s.string().check(s.pattern("https://.*"))),
    }),
  );
