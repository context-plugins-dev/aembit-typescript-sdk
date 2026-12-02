import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  policyCredentialMappingDtoInternalSchema,
  policyCredentialMappingDtoSchema,
  type PolicyCredentialMappingDto,
} from "./policy-credential-mapping-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Patch request for an Access Policy */
export type PatchPolicyV2Dto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
  /** Client Workload associated with this Access Policy */
  clientWorkload?: string;
  /** Server Workload associated with this Access Policy */
  serverWorkload?: string;
  /** Credential Providers associated with this Access Policy */
  credentialProviders?: PolicyCredentialMappingDto[] | null;
  /** Trust Providers associated with this Access Policy */
  trustProviders?: string[] | null;
  /** Access Conditions associated with this Access Policy */
  accessConditions?: string[] | null;
  /** Content Security associated with this Access Policy */
  contentSecurity?: string[] | null;
};

const patchPolicyV2DtoProperties: s.Shape<PatchPolicyV2Dto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  clientWorkload: s.optional(s.string()),
  serverWorkload: s.optional(s.string()),
  credentialProviders: s.optionalNullable(s.array(s.lazy(() => policyCredentialMappingDtoInternalSchema))),
  trustProviders: s.optionalNullable(s.array(s.string())),
  accessConditions: s.optionalNullable(s.array(s.string())),
  contentSecurity: s.optionalNullable(s.array(s.string())),
};

export const patchPolicyV2DtoInternalSchema: Schema<PatchPolicyV2Dto> =
  s.object<PatchPolicyV2Dto>(patchPolicyV2DtoProperties);

export const patchPolicyV2DtoSchema: Schema<PatchPolicyV2Dto> = s.lazySchema(() =>
  s.object<PatchPolicyV2Dto>({
    ...patchPolicyV2DtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    credentialProviders: s.optionalNullable(s.array(s.lazy(() => policyCredentialMappingDtoSchema))),
  }),
);
