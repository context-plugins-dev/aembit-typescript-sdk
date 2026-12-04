import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  entityMetaDtoGetPolicyDtoVariantXsdrvtInternalSchema,
  entityMetaDtoGetPolicyDtoVariantXsdrvtSchema,
  type EntityMetaDtoGetPolicyDtoVariantXsdrvt,
} from "./entity-meta-dto-get-policy-dto-variant-xsdrvt.js";
import {
  entityMetaDtoGetPolicyDtoInternalSchema,
  entityMetaDtoGetPolicyDtoSchema,
  type EntityMetaDtoGetPolicyDto,
} from "./entity-meta-dto-get-policy-dto.js";
import { entityMetaDtoInternalSchema, entityMetaDtoSchema, type EntityMetaDto } from "./entity-meta-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Individual Access Policy */
export type GetPolicyDto = {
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
  /** Client Workload associated with this Access Policy */
  clientWorkload?: EntityMetaDtoGetPolicyDto;
  /** Server Workload associated with this Access Policy */
  serverWorkload?: EntityMetaDtoGetPolicyDtoVariantXsdrvt;
  /** Trust Providers associated with this Access Policy */
  trustProviders?: EntityMetaDto[] | null;
  /** Credential Providers associated with this Access Policy */
  credentialProviders?: EntityMetaDto[] | null;
  /** Access Conditions associated with this Access Policy */
  accessConditions?: EntityMetaDto[] | null;
  /** Content Security associated with this Access Policy */
  contentSecurity?: EntityMetaDto[] | null;
};

const getPolicyDtoProperties: s.Shape<GetPolicyDto> = {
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
  clientWorkload: s.optional(s.lazy(() => entityMetaDtoGetPolicyDtoInternalSchema)),
  serverWorkload: s.optional(s.lazy(() => entityMetaDtoGetPolicyDtoVariantXsdrvtInternalSchema)),
  trustProviders: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoInternalSchema))),
  credentialProviders: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoInternalSchema))),
  accessConditions: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoInternalSchema))),
  contentSecurity: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoInternalSchema))),
};

export const getPolicyDtoInternalSchema: Schema<GetPolicyDto> =
  s.object<GetPolicyDto>(getPolicyDtoProperties);

export const getPolicyDtoSchema: Schema<GetPolicyDto> = s.lazySchema(() =>
  s.object<GetPolicyDto>({
    ...getPolicyDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    clientWorkload: s.optional(s.lazy(() => entityMetaDtoGetPolicyDtoSchema)),
    serverWorkload: s.optional(s.lazy(() => entityMetaDtoGetPolicyDtoVariantXsdrvtSchema)),
    trustProviders: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoSchema))),
    credentialProviders: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoSchema))),
    accessConditions: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoSchema))),
    contentSecurity: s.optionalNullable(s.array(s.lazy(() => entityMetaDtoSchema))),
  }),
);
