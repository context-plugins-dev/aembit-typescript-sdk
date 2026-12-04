import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Client Workload associated with this Access Policy */
export type EntityMetaDtoGetPolicyDto = {
  externalId?: string;
  name?: string | null;
  isActive?: boolean;
  tags?: TagDto[] | null;
};

const entityMetaDtoGetPolicyDtoProperties: s.Shape<EntityMetaDtoGetPolicyDto> = {
  externalId: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  isActive: s.optional(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const entityMetaDtoGetPolicyDtoInternalSchema: Schema<EntityMetaDtoGetPolicyDto> =
  s.object<EntityMetaDtoGetPolicyDto>(entityMetaDtoGetPolicyDtoProperties);

export const entityMetaDtoGetPolicyDtoSchema: Schema<EntityMetaDtoGetPolicyDto> = s.lazySchema(() =>
  s.object<EntityMetaDtoGetPolicyDto>({
    ...entityMetaDtoGetPolicyDtoProperties,
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
