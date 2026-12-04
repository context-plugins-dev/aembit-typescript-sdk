import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  auditActorDtoAuditLogDtoSchema,
  type AuditActorDtoAuditLogDto,
} from "./audit-actor-dto-audit-log-dto.js";
import {
  auditClientDtoAuditLogDtoSchema,
  type AuditClientDtoAuditLogDto,
} from "./audit-client-dto-audit-log-dto.js";
import {
  auditOutcomeDtoAuditLogDtoSchema,
  type AuditOutcomeDtoAuditLogDto,
} from "./audit-outcome-dto-audit-log-dto.js";
import {
  eventResultDtoAuditLogDtoSchema,
  type EventResultDtoAuditLogDto,
} from "./event-result-dto-audit-log-dto.js";

/** DTO for an individual Aembit Audit Log */
export type AuditLogDto = {
  /** ID of an Aembit Audit Log */
  externalId?: string;
  /** Resource Set ID of an Aembit Audit Log */
  resourceSetId?: string;
  /** Category of an Aembit Audit Log (e.g. Users, AccessPolicies, Workloads, etc.) */
  category?: string | null;
  /** Actor DTO of an Aembit Audit Log */
  actor?: AuditActorDtoAuditLogDto;
  /** Activity of an Aembit Audit Log */
  activity?: string | null;
  /** Target of an Aembit Audit Log */
  target?: string | null;
  /** Remote Client DTO of an Aembit Audit Log */
  client?: AuditClientDtoAuditLogDto;
  /** Outcome DTO of an Aembit Audit Log */
  outcome?: AuditOutcomeDtoAuditLogDto;
  /** Attestation Result DTO for an AgentController of an Aembit Audit Log */
  trustProvider?: EventResultDtoAuditLogDto;
  /** Severity of an Aembit Audit Log */
  severity?: string | null;
  /** Timestamp of when this Aembit Audit Log was created */
  createdAt?: Date;
};

export const auditLogDtoSchema: Schema<AuditLogDto> = s.object<AuditLogDto>({
  externalId: s.optional(s.string()),
  resourceSetId: s.optional(s.string()),
  category: s.optionalNullable(s.string()),
  actor: s.optional(s.lazy(() => auditActorDtoAuditLogDtoSchema)),
  activity: s.optionalNullable(s.string()),
  target: s.optionalNullable(s.string()),
  client: s.optional(s.lazy(() => auditClientDtoAuditLogDtoSchema)),
  outcome: s.optional(s.lazy(() => auditOutcomeDtoAuditLogDtoSchema)),
  trustProvider: s.optional(s.lazy(() => eventResultDtoAuditLogDtoSchema)),
  severity: s.optionalNullable(s.string()),
  createdAt: s.optional(s.dateTime()),
});
