import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { userAgentDto2Schema, type UserAgentDto2 } from "./user-agent-dto2.js";

/** Remote Client DTO of an Aembit Audit Log */
export type AuditClientDto1 = {
  /** IP Address of the remote client */
  ipAddress?: string | null;
  /** HTTP User Agent of the remote client */
  userAgent?: UserAgentDto2;
};

export const auditClientDto1Schema: Schema<AuditClientDto1> = s.object<AuditClientDto1>({
  ipAddress: s.optionalNullable(s.string()),
  userAgent: s.optional(s.lazy(() => userAgentDto2Schema)),
});
