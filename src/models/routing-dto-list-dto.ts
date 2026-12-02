import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { routingDtoInternalSchema, routingDtoSchema, type RoutingDto } from "./routing-dto.js";

export type RoutingDtoListDto = {
  /** Current page number of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP StatusCode for the current result */
  statusCode?: number;
  /** Total number of entities available */
  recordsTotal?: number;
  /** Page of entities for this request */
  entities?: RoutingDto[] | null;
};

const routingDtoListDtoProperties: s.Shape<RoutingDtoListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  entities: s.optionalNullable(s.array(s.lazy(() => routingDtoInternalSchema))),
};

export const routingDtoListDtoInternalSchema: Schema<RoutingDtoListDto> =
  s.object<RoutingDtoListDto>(routingDtoListDtoProperties);

export const routingDtoListDtoSchema: Schema<RoutingDtoListDto> = s.lazySchema(() =>
  s.object<RoutingDtoListDto>({
    ...routingDtoListDtoProperties,
    entities: s.optionalNullable(s.array(s.lazy(() => routingDtoSchema))),
  }),
);
