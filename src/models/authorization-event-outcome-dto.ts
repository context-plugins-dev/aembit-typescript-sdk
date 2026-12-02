import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Outcome of an individual Aembit Access Authorization Event */
export type AuthorizationEventOutcomeDto = {
  /** Result of an individual Aembit Access Authorization Event */
  result?: string | null;
  /** Reason for the Result of an individual Aembit Access Authorization Event */
  reason?: string | null;
};

export const authorizationEventOutcomeDtoSchema: Schema<AuthorizationEventOutcomeDto> =
  s.object<AuthorizationEventOutcomeDto>({
    result: s.optionalNullable(s.string()),
    reason: s.optionalNullable(s.string()),
  });
