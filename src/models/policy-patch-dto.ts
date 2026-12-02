import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Patch request for an Access Policy */
export type PolicyPatchDto = {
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
  /** Credential Provider associated with this Access Policy */
  credentialProvider?: string | null;
  /** Trust Providers associated with this Access Policy */
  trustProviders?: string[] | null;
  /** Access Conditions associated with this Access Policy */
  accessConditions?: string[] | null;
  /** Content Security associated with this Access Policy */
  contentSecurity?: string[] | null;
};

const policyPatchDtoProperties: s.Shape<PolicyPatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  clientWorkload: s.optional(s.string()),
  serverWorkload: s.optional(s.string()),
  credentialProvider: s.optionalNullable(s.string()),
  trustProviders: s.optionalNullable(s.array(s.string())),
  accessConditions: s.optionalNullable(s.array(s.string())),
  contentSecurity: s.optionalNullable(s.array(s.string())),
};

export const policyPatchDtoInternalSchema: Schema<PolicyPatchDto> =
  s.object<PolicyPatchDto>(policyPatchDtoProperties);

export const policyPatchDtoSchema: Schema<PolicyPatchDto> = s.lazySchema(() =>
  s.object<PolicyPatchDto>({
    ...policyPatchDtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
