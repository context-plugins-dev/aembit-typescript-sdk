import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type EventMetaDto = {
  timestamp?: Date;
  eventType?: string | null;
  eventId?: string | null;
  resourceSetId?: string;
  policyId?: string | null;
  action?: string | null;
  connectionId?: string | null;
  severity?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, unknown>;
};

export const eventMetaDtoSchema: Schema<EventMetaDto> = s.object<EventMetaDto>(
  {
    timestamp: s.optional(s.dateTime()),
    eventType: s.optionalNullable(s.string()),
    eventId: s.optionalNullable(s.string()),
    resourceSetId: s.optional(s.string()),
    policyId: s.optionalNullable(s.string()),
    action: s.optionalNullable(s.string()),
    connectionId: s.optionalNullable(s.string()),
    severity: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.unknown() },
);
