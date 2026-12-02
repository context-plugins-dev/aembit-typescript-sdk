import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Outcome information for an individual Aembit Access Authorization Event */
export type AuthorizationEventOutcomeDto2 = {
  /** Result of an individual Aembit Access Authorization Event */
  result?: string | null;
  /** Reason for the Result of an individual Aembit Access Authorization Event */
  reason?: string | null;
};

export const authorizationEventOutcomeDto2Schema: Schema<AuthorizationEventOutcomeDto2> =
  s.object<AuthorizationEventOutcomeDto2>({
    result: s.optionalNullable(s.string()),
    reason: s.optionalNullable(s.string()),
  });
