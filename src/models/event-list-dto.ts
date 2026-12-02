import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { eventDtoSchema, type EventDto } from "./event-dto.js";

export type EventListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  statusCode?: number;
  recordsTotal?: number;
  workloadEvents?: EventDto[] | null;
};

export const eventListDtoSchema: Schema<EventListDto> = s.object<EventListDto>({
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  workloadEvents: s.optionalNullable(s.array(s.lazy(() => eventDtoSchema))),
});
