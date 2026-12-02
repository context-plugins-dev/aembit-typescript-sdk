import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Individual Access Entity Attestation Result of an Aembit Access Authorization Event */
export type AuthorizationEventAtttestationResultDto = {
  /** Access Entity ID */
  id?: string;
  /** Access Entity Name */
  name?: string | null;
  /** Access Entity processing Result for this Access Authorization Event */
  result?: string | null;
  /** List of matched Access Entity Identifiers */
  matches?: string[] | null;
  reason?: string | null;
  attribute?: string | null;
  expectedValue?: string | null;
  expectedValues?: string[] | null;
  actualValue?: string | null;
};

export const authorizationEventAtttestationResultDtoSchema: Schema<AuthorizationEventAtttestationResultDto> =
  s.object<AuthorizationEventAtttestationResultDto>({
    id: s.optional(s.string()),
    name: s.optionalNullable(s.string()),
    result: s.optionalNullable(s.string()),
    matches: s.optionalNullable(s.array(s.string())),
    reason: s.optionalNullable(s.string()),
    attribute: s.optionalNullable(s.string()),
    expectedValue: s.optionalNullable(s.string()),
    expectedValues: s.optionalNullable(s.array(s.string())),
    actualValue: s.optionalNullable(s.string()),
  });
