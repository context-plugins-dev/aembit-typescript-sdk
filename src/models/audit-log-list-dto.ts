import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditLogDtoSchema, type AuditLogDto } from "./audit-log-dto.js";

/** Page of Aembit Audit Logs */
export type AuditLogListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Aembit Audit Logs */
  recordsTotal?: number;
  /** Page of Aembit Audit Logs */
  auditLogs?: AuditLogDto[] | null;
};

export const auditLogListDtoSchema: Schema<AuditLogListDto> = s.object<AuditLogListDto>({
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  auditLogs: s.optionalNullable(s.array(s.lazy(() => auditLogDtoSchema))),
});
