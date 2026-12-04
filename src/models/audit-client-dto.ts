import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  userAgentDtoAuditClientDtoSchema,
  type UserAgentDtoAuditClientDto,
} from "./user-agent-dto-audit-client-dto.js";

/** DTO for the Client details of an Aembit Audit Log */
export type AuditClientDto = {
  /** IP Address of the remote client */
  ipAddress?: string | null;
  /** HTTP User Agent of the remote client */
  userAgent?: UserAgentDtoAuditClientDto;
};

export const auditClientDtoSchema: Schema<AuditClientDto> = s.object<AuditClientDto>({
  ipAddress: s.optionalNullable(s.string()),
  userAgent: s.optional(s.lazy(() => userAgentDtoAuditClientDtoSchema)),
});
