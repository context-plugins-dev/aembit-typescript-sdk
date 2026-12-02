import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Access Entity Result of an Aembit Access Authorization Event */
export type AuthorizationEventEntityResultDto = {
  /** Access Entity ID */
  id?: string;
  /** Access Entity Name */
  name?: string | null;
  /** Access Entity processing Result for this Access Authorization Event */
  result?: string | null;
  /** List of matched Access Entity Identifiers */
  matches?: string[] | null;
};

export const authorizationEventEntityResultDtoSchema: Schema<AuthorizationEventEntityResultDto> =
  s.object<AuthorizationEventEntityResultDto>({
    id: s.optional(s.string()),
    name: s.optionalNullable(s.string()),
    result: s.optionalNullable(s.string()),
    matches: s.optionalNullable(s.array(s.string())),
  });
