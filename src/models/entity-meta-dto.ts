import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

export type EntityMetaDto = {
  externalId?: string;
  name?: string | null;
  isActive?: boolean;
  tags?: TagDto[] | null;
};

const entityMetaDtoProperties: s.Shape<EntityMetaDto> = {
  externalId: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  isActive: s.optional(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const entityMetaDtoInternalSchema: Schema<EntityMetaDto> =
  s.object<EntityMetaDto>(entityMetaDtoProperties);

export const entityMetaDtoSchema: Schema<EntityMetaDto> = s.lazySchema(() =>
  s.object<EntityMetaDto>({
    ...entityMetaDtoProperties,
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
