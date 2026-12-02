import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Attestation Result DTO for an AgentController of an Aembit Audit Log */
export type EventResultDto2 = {
  reason?: string | null;
  attribute?: string | null;
  expectedValue?: string | null;
  actualValue?: string | null;
};

export const eventResultDto2Schema: Schema<EventResultDto2> = s.object<EventResultDto2>({
  reason: s.optionalNullable(s.string()),
  attribute: s.optionalNullable(s.string()),
  expectedValue: s.optionalNullable(s.string()),
  actualValue: s.optionalNullable(s.string()),
});
