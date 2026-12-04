import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Attestation Result DTO for an AgentController of an Aembit Audit Log */
export type EventResultDtoAuditLogDto = {
  reason?: string | null;
  attribute?: string | null;
  expectedValue?: string | null;
  actualValue?: string | null;
};

export const eventResultDtoAuditLogDtoSchema: Schema<EventResultDtoAuditLogDto> =
  s.object<EventResultDtoAuditLogDto>({
    reason: s.optionalNullable(s.string()),
    attribute: s.optionalNullable(s.string()),
    expectedValue: s.optionalNullable(s.string()),
    actualValue: s.optionalNullable(s.string()),
  });
