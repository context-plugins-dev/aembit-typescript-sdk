import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** DTO for the Outcome of an individual Aembit Audit Log */
export type AuditOutcomeDto = {
  /** Reason for the outcome of this Aembit Audit Log */
  reason?: string | null;
  /** Outcome of the action associated with this Aembit Audit Log */
  result?: string | null;
};

export const auditOutcomeDtoSchema: Schema<AuditOutcomeDto> = s.object<AuditOutcomeDto>({
  reason: s.optionalNullable(s.string()),
  result: s.optionalNullable(s.string()),
});
