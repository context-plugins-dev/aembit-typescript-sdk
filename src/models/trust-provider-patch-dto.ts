import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { publicKeyValidationDtoSchema, type PublicKeyValidationDto } from "./public-key-validation-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import {
  trustProviderMatchRuleDtoInternalSchema,
  trustProviderMatchRuleDtoSchema,
  type TrustProviderMatchRuleDto,
} from "./trust-provider-match-rule-dto.js";

/** Patch request for an individual Trust Provider */
export type TrustProviderPatchDto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
  /** Trust Provider Type */
  provider?: string | null;
  /** Trust Provider Match Rules */
  matchRules?: TrustProviderMatchRuleDto[] | null;
  /** OIDC URL to use for retrieving JWKS Public Keys */
  oidcUrl?: string | null;
  /** PEM Input Type */
  pemType?: string | null;
  /** Trust Provider Certificate or Public Key for cryptographic attestation */
  certificate?: string | null;
  /** Jwks Content for cryptographic attestation */
  jwks?: string | null;
  /** Symmetric Key */
  symmetricKey?: string | null;
  /** Response to a request for Public Key Validation */
  publicKeyValidation?: PublicKeyValidationDto;
  /** Metadata URL of the remote SSO Identity Provider */
  metadataUrl?: string | null;
  /** Metadata XML content of the remote SSO Identity Provider */
  metadataXml?: string | null;
};

const trustProviderPatchDtoProperties: s.Shape<TrustProviderPatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  provider: s.optionalNullable(s.string()),
  matchRules: s.optionalNullable(s.array(s.lazy(() => trustProviderMatchRuleDtoInternalSchema))),
  oidcUrl: s.optionalNullable(s.string()),
  pemType: s.optionalNullable(s.string()),
  certificate: s.optionalNullable(s.string()),
  jwks: s.optionalNullable(s.string()),
  symmetricKey: s.optionalNullable(s.string()),
  publicKeyValidation: s.optional(s.lazy(() => publicKeyValidationDtoSchema)),
  metadataUrl: s.optionalNullable(s.string()),
  metadataXml: s.optionalNullable(s.string()),
};

export const trustProviderPatchDtoInternalSchema: Schema<TrustProviderPatchDto> =
  s.object<TrustProviderPatchDto>(trustProviderPatchDtoProperties);

export const trustProviderPatchDtoSchema: Schema<TrustProviderPatchDto> = s.lazySchema(() =>
  s.object<TrustProviderPatchDto>({
    ...trustProviderPatchDtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    matchRules: s.optionalNullable(s.array(s.lazy(() => trustProviderMatchRuleDtoSchema))),
    metadataUrl: s.optionalNullable(s.string().check(s.pattern("https://.*"))),
  }),
);
