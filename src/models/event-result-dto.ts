import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type EventResultDto = {
  reason?: string | null;
  attribute?: string | null;
  expectedValue?: string | null;
  actualValue?: string | null;
};

export const eventResultDtoSchema: Schema<EventResultDto> = s.object<EventResultDto>({
  reason: s.optionalNullable(s.string()),
  attribute: s.optionalNullable(s.string()),
  expectedValue: s.optionalNullable(s.string()),
  actualValue: s.optionalNullable(s.string()),
});
