import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditActorDto2Schema, type AuditActorDto2 } from "./audit-actor-dto2.js";
import { auditClientDto1Schema, type AuditClientDto1 } from "./audit-client-dto1.js";
import { auditOutcomeDto2Schema, type AuditOutcomeDto2 } from "./audit-outcome-dto2.js";
import { eventResultDto2Schema, type EventResultDto2 } from "./event-result-dto2.js";

/** DTO for an individual Aembit Audit Log */
export type AuditLogDto = {
  /** ID of an Aembit Audit Log */
  externalId?: string;
  /** Resource Set ID of an Aembit Audit Log */
  resourceSetId?: string;
  /** Category of an Aembit Audit Log (e.g. Users, AccessPolicies, Workloads, etc.) */
  category?: string | null;
  /** Actor DTO of an Aembit Audit Log */
  actor?: AuditActorDto2;
  /** Activity of an Aembit Audit Log */
  activity?: string | null;
  /** Target of an Aembit Audit Log */
  target?: string | null;
  /** Remote Client DTO of an Aembit Audit Log */
  client?: AuditClientDto1;
  /** Outcome DTO of an Aembit Audit Log */
  outcome?: AuditOutcomeDto2;
  /** Attestation Result DTO for an AgentController of an Aembit Audit Log */
  trustProvider?: EventResultDto2;
  /** Severity of an Aembit Audit Log */
  severity?: string | null;
  /** Timestamp of when this Aembit Audit Log was created */
  createdAt?: Date;
};

export const auditLogDtoSchema: Schema<AuditLogDto> = s.object<AuditLogDto>({
  externalId: s.optional(s.string()),
  resourceSetId: s.optional(s.string()),
  category: s.optionalNullable(s.string()),
  actor: s.optional(s.lazy(() => auditActorDto2Schema)),
  activity: s.optionalNullable(s.string()),
  target: s.optionalNullable(s.string()),
  client: s.optional(s.lazy(() => auditClientDto1Schema)),
  outcome: s.optional(s.lazy(() => auditOutcomeDto2Schema)),
  trustProvider: s.optional(s.lazy(() => eventResultDto2Schema)),
  severity: s.optionalNullable(s.string()),
  createdAt: s.optional(s.dateTime()),
});
