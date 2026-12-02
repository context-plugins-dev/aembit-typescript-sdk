import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TimeAccessConditionTimezoneDto = {
  group?: string | null;
  label?: string | null;
  timezone?: string | null;
};

export const timeAccessConditionTimezoneDtoSchema: Schema<TimeAccessConditionTimezoneDto> =
  s.object<TimeAccessConditionTimezoneDto>({
    group: s.optionalNullable(s.string()),
    label: s.optionalNullable(s.string()),
    timezone: s.optionalNullable(s.string()),
  });
