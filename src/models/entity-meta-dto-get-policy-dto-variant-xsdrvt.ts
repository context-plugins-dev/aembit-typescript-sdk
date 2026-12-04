import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Server Workload associated with this Access Policy */
export type EntityMetaDtoGetPolicyDtoVariantXsdrvt = {
  externalId?: string;
  name?: string | null;
  isActive?: boolean;
  tags?: TagDto[] | null;
};

const entityMetaDtoGetPolicyDtoVariantXsdrvtProperties: s.Shape<EntityMetaDtoGetPolicyDtoVariantXsdrvt> = {
  externalId: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  isActive: s.optional(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const entityMetaDtoGetPolicyDtoVariantXsdrvtInternalSchema: Schema<EntityMetaDtoGetPolicyDtoVariantXsdrvt> =
  s.object<EntityMetaDtoGetPolicyDtoVariantXsdrvt>(entityMetaDtoGetPolicyDtoVariantXsdrvtProperties);

export const entityMetaDtoGetPolicyDtoVariantXsdrvtSchema: Schema<EntityMetaDtoGetPolicyDtoVariantXsdrvt> =
  s.lazySchema(() =>
    s.object<EntityMetaDtoGetPolicyDtoVariantXsdrvt>({
      ...entityMetaDtoGetPolicyDtoVariantXsdrvtProperties,
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    }),
  );
