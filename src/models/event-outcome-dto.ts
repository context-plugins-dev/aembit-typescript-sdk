import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type EventOutcomeDto = {
  result?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, unknown>;
};

export const eventOutcomeDtoSchema: Schema<EventOutcomeDto> = s.object<EventOutcomeDto>(
  {
    result: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.unknown() },
);
