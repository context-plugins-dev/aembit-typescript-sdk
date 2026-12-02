import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { eventMetaDtoSchema, type EventMetaDto } from "./event-meta-dto.js";
import { eventNetworkDtoSchema, type EventNetworkDto } from "./event-network-dto.js";
import { eventOutcomeDtoSchema, type EventOutcomeDto } from "./event-outcome-dto.js";

export type EventDto = {
  meta?: EventMetaDto;
  network?: EventNetworkDto;
  outcome?: EventOutcomeDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, unknown>;
};

export const eventDtoSchema: Schema<EventDto> = s.object<EventDto>(
  {
    meta: s.optional(s.lazy(() => eventMetaDtoSchema)),
    network: s.optional(s.lazy(() => eventNetworkDtoSchema)),
    outcome: s.optional(s.lazy(() => eventOutcomeDtoSchema)),
  },
  { additionalProperties: s.unknown() },
);
