import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Outcome information for an individual Aembit Access Authorization Event */
export type AuthorizationEventOutcomeDtoAuthorizationEventDto = {
  /** Result of an individual Aembit Access Authorization Event */
  result?: string | null;
  /** Reason for the Result of an individual Aembit Access Authorization Event */
  reason?: string | null;
};

export const authorizationEventOutcomeDtoAuthorizationEventDtoSchema: Schema<AuthorizationEventOutcomeDtoAuthorizationEventDto> =
  s.object<AuthorizationEventOutcomeDtoAuthorizationEventDto>({
    result: s.optionalNullable(s.string()),
    reason: s.optionalNullable(s.string()),
  });
