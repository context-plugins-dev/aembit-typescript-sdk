import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Client Workload associated with this Access Policy */
export type EntityMetaDto1 = {
  externalId?: string;
  name?: string | null;
  isActive?: boolean;
  tags?: TagDto[] | null;
};

const entityMetaDto1Properties: s.Shape<EntityMetaDto1> = {
  externalId: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  isActive: s.optional(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const entityMetaDto1InternalSchema: Schema<EntityMetaDto1> =
  s.object<EntityMetaDto1>(entityMetaDto1Properties);

export const entityMetaDto1Schema: Schema<EntityMetaDto1> = s.lazySchema(() =>
  s.object<EntityMetaDto1>({
    ...entityMetaDto1Properties,
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
