import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Outcome DTO of an Aembit Audit Log */
export type AuditOutcomeDtoAuditLogDto = {
  /** Reason for the outcome of this Aembit Audit Log */
  reason?: string | null;
  /** Outcome of the action associated with this Aembit Audit Log */
  result?: string | null;
};

export const auditOutcomeDtoAuditLogDtoSchema: Schema<AuditOutcomeDtoAuditLogDto> =
  s.object<AuditOutcomeDtoAuditLogDto>({
    reason: s.optionalNullable(s.string()),
    result: s.optionalNullable(s.string()),
  });
