import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  userAgentDtoAuditClientDtoSchema,
  type UserAgentDtoAuditClientDto,
} from "./user-agent-dto-audit-client-dto.js";

/** Remote Client DTO of an Aembit Audit Log */
export type AuditClientDtoAuditLogDto = {
  /** IP Address of the remote client */
  ipAddress?: string | null;
  /** HTTP User Agent of the remote client */
  userAgent?: UserAgentDtoAuditClientDto;
};

export const auditClientDtoAuditLogDtoSchema: Schema<AuditClientDtoAuditLogDto> =
  s.object<AuditClientDtoAuditLogDto>({
    ipAddress: s.optionalNullable(s.string()),
    userAgent: s.optional(s.lazy(() => userAgentDtoAuditClientDtoSchema)),
  });
