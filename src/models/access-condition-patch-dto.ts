import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Patch Request DTO for individual Access Condition */
export type AccessConditionPatchDto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
};

const accessConditionPatchDtoProperties: s.Shape<AccessConditionPatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const accessConditionPatchDtoInternalSchema: Schema<AccessConditionPatchDto> =
  s.object<AccessConditionPatchDto>(accessConditionPatchDtoProperties);

export const accessConditionPatchDtoSchema: Schema<AccessConditionPatchDto> = s.lazySchema(() =>
  s.object<AccessConditionPatchDto>({
    ...accessConditionPatchDtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
