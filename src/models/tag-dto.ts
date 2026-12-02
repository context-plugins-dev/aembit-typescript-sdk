import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Aembit Entity Tag Details */
export type TagDto = {
  /** Tag Key */
  key: string;
  /** Tag Key Value */
  value: string;
};

const tagDtoProperties: s.Shape<TagDto> = {
  key: s.string(),
  value: s.string(),
};

export const tagDtoInternalSchema: Schema<TagDto> = s.object<TagDto>(tagDtoProperties);

export const tagDtoSchema: Schema<TagDto> = s.lazySchema(() =>
  s.object<TagDto>({
    ...tagDtoProperties,
    key: s.string().check(s.minLength(1)),
    value: s.string().check(s.minLength(1)),
  }),
);
