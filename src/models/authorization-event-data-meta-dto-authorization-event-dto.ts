import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Metadata for an individual Aembit Access Authorization Event */
export type AuthorizationEventDataMetaDtoAuthorizationEventDto = {
  /** Remote Client IP Address of the Access Authorization Request */
  clientIp?: string | null;
  /** Timestamp of the Access Authorization Request */
  timestamp?: Date;
  /** Event Type of the Access Authorization Request */
  eventType?: string | null;
  /** Unique ID of the Access Authorization Event */
  eventId?: string;
  /** Resource Set ID of the Access Authorization Event */
  resourceSetId?: string;
  /** Context ID of the Access Authorization Events for a single Access Authorization Request */
  contextId?: string;
  /** Directive ID of the Access Authorization Event (if available) */
  directiveId?: string;
  /** Severity of the Access Authorization Event (e.g. Info, Warning, Error) */
  severity?: string | null;
};

export const authorizationEventDataMetaDtoAuthorizationEventDtoSchema: Schema<AuthorizationEventDataMetaDtoAuthorizationEventDto> =
  s.object<AuthorizationEventDataMetaDtoAuthorizationEventDto>({
    clientIp: s.optionalNullable(s.string()),
    timestamp: s.optional(s.dateTime()),
    eventType: s.optionalNullable(s.string()),
    eventId: s.optional(s.string()),
    resourceSetId: s.optional(s.string()),
    contextId: s.optional(s.string()),
    directiveId: s.optional(s.string()),
    severity: s.optionalNullable(s.string()),
    _keysMap: {
      clientIp: "clientIP",
    },
  });
