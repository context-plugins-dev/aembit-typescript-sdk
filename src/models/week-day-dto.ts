import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type WeekDayDto = {
  name?: string | null;
  ordinal?: number;
};

export const weekDayDtoSchema: Schema<WeekDayDto> = s.object<WeekDayDto>({
  name: s.optionalNullable(s.string()),
  ordinal: s.optional(s.int()),
});
