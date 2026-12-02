import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  policyCredentialMappingDtoInternalSchema,
  policyCredentialMappingDtoSchema,
  type PolicyCredentialMappingDto,
} from "./policy-credential-mapping-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Create/Update Access Policy */
export type CreatePolicyDto = {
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
  /** Credential Providers associated with this Access Policy */
  credentialProviders?: PolicyCredentialMappingDto[] | null;
  /** Trust Providers associated with this Access Policy */
  trustProviders?: string[] | null;
  /** Access Conditions associated with this Access Policy */
  accessConditions?: string[] | null;
  /** Content Security associated with this Access Policy */
  contentSecurity?: string[] | null;
  /** Client Workload associated with this Access Policy */
  clientWorkload?: string;
  /** Server Workload associated with this Access Policy */
  serverWorkload?: string;
};

const createPolicyDtoProperties: s.Shape<CreatePolicyDto> = {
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
  credentialProviders: s.optionalNullable(s.array(s.lazy(() => policyCredentialMappingDtoInternalSchema))),
  trustProviders: s.optionalNullable(s.array(s.string())),
  accessConditions: s.optionalNullable(s.array(s.string())),
  contentSecurity: s.optionalNullable(s.array(s.string())),
  clientWorkload: s.optional(s.string()),
  serverWorkload: s.optional(s.string()),
};

export const createPolicyDtoInternalSchema: Schema<CreatePolicyDto> =
  s.object<CreatePolicyDto>(createPolicyDtoProperties);

export const createPolicyDtoSchema: Schema<CreatePolicyDto> = s.lazySchema(() =>
  s.object<CreatePolicyDto>({
    ...createPolicyDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    credentialProviders: s.optionalNullable(s.array(s.lazy(() => policyCredentialMappingDtoSchema))),
  }),
);
