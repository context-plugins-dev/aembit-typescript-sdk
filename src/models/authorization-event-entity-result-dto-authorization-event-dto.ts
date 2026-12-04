import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Server Workload information for an individual Aembit Access Authorization Event */
export type AuthorizationEventEntityResultDtoAuthorizationEventDto = {
  /** Access Entity ID */
  id?: string;
  /** Access Entity Name */
  name?: string | null;
  /** Access Entity processing Result for this Access Authorization Event */
  result?: string | null;
  /** List of matched Access Entity Identifiers */
  matches?: string[] | null;
};

export const authorizationEventEntityResultDtoAuthorizationEventDtoSchema: Schema<AuthorizationEventEntityResultDtoAuthorizationEventDto> =
  s.object<AuthorizationEventEntityResultDtoAuthorizationEventDto>({
    id: s.optional(s.string()),
    name: s.optionalNullable(s.string()),
    result: s.optionalNullable(s.string()),
    matches: s.optionalNullable(s.array(s.string())),
  });
