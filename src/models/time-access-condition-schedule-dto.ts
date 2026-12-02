import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { weekDayDtoSchema, type WeekDayDto } from "./week-day-dto.js";

export type TimeAccessConditionScheduleDto = {
  startTime?: string;
  endTime?: string;
  weekDay?: WeekDayDto;
};

export const timeAccessConditionScheduleDtoSchema: Schema<TimeAccessConditionScheduleDto> =
  s.object<TimeAccessConditionScheduleDto>({
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
    weekDay: s.optional(s.lazy(() => weekDayDtoSchema)),
  });
