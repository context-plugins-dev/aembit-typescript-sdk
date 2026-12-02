import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Server Workload associated with this Access Policy */
export type EntityMetaDto2 = {
  externalId?: string;
  name?: string | null;
  isActive?: boolean;
  tags?: TagDto[] | null;
};

const entityMetaDto2Properties: s.Shape<EntityMetaDto2> = {
  externalId: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  isActive: s.optional(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const entityMetaDto2InternalSchema: Schema<EntityMetaDto2> =
  s.object<EntityMetaDto2>(entityMetaDto2Properties);

export const entityMetaDto2Schema: Schema<EntityMetaDto2> = s.lazySchema(() =>
  s.object<EntityMetaDto2>({
    ...entityMetaDto2Properties,
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
