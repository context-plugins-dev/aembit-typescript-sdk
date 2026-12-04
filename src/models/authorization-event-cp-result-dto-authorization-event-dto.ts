import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Credential Provider information for an individual Aembit Access Authorization Event */
export type AuthorizationEventCpResultDtoAuthorizationEventDto = {
  /** Access Entity ID */
  id?: string;
  /** Access Entity Name */
  name?: string | null;
  /** Access Entity processing Result for this Access Authorization Event */
  result?: string | null;
  /** List of matched Access Entity Identifiers */
  matches?: string[] | null;
  /** Credential Provider Type */
  type?: string | null;
  /** Credential Provider Failure Reason */
  reason?: string | null;
};

export const authorizationEventCpResultDtoAuthorizationEventDtoSchema: Schema<AuthorizationEventCpResultDtoAuthorizationEventDto> =
  s.object<AuthorizationEventCpResultDtoAuthorizationEventDto>({
    id: s.optional(s.string()),
    name: s.optionalNullable(s.string()),
    result: s.optionalNullable(s.string()),
    matches: s.optionalNullable(s.array(s.string())),
    type: s.optionalNullable(s.string()),
    reason: s.optionalNullable(s.string()),
  });
