import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  resourceSetDtoInternalSchema,
  resourceSetDtoSchema,
  type ResourceSetDto,
} from "./resource-set-dto.js";

export type ResourceSetDtoListDto = {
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
  entities?: ResourceSetDto[] | null;
};

const resourceSetDtoListDtoProperties: s.Shape<ResourceSetDtoListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  entities: s.optionalNullable(s.array(s.lazy(() => resourceSetDtoInternalSchema))),
};

export const resourceSetDtoListDtoInternalSchema: Schema<ResourceSetDtoListDto> =
  s.object<ResourceSetDtoListDto>(resourceSetDtoListDtoProperties);

export const resourceSetDtoListDtoSchema: Schema<ResourceSetDtoListDto> = s.lazySchema(() =>
  s.object<ResourceSetDtoListDto>({
    ...resourceSetDtoListDtoProperties,
    entities: s.optionalNullable(s.array(s.lazy(() => resourceSetDtoSchema))),
  }),
);
