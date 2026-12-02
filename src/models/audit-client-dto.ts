import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { userAgentDto2Schema, type UserAgentDto2 } from "./user-agent-dto2.js";

/** DTO for the Client details of an Aembit Audit Log */
export type AuditClientDto = {
  /** IP Address of the remote client */
  ipAddress?: string | null;
  /** HTTP User Agent of the remote client */
  userAgent?: UserAgentDto2;
};

export const auditClientDtoSchema: Schema<AuditClientDto> = s.object<AuditClientDto>({
  ipAddress: s.optionalNullable(s.string()),
  userAgent: s.optional(s.lazy(() => userAgentDto2Schema)),
});
