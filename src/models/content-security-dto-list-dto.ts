import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { entityInternalSchema, entitySchema, type Entity } from "./unions/entity.js";

export type ContentSecurityDtoListDto = {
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
  entities?: Entity[] | null;
};

const contentSecurityDtoListDtoProperties: s.Shape<ContentSecurityDtoListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  entities: s.optionalNullable(s.array(s.lazy(() => entityInternalSchema))),
};

export const contentSecurityDtoListDtoInternalSchema: Schema<ContentSecurityDtoListDto> =
  s.object<ContentSecurityDtoListDto>(contentSecurityDtoListDtoProperties);

export const contentSecurityDtoListDtoSchema: Schema<ContentSecurityDtoListDto> = s.lazySchema(() =>
  s.object<ContentSecurityDtoListDto>({
    ...contentSecurityDtoListDtoProperties,
    entities: s.optionalNullable(s.array(s.lazy(() => entitySchema))),
  }),
);
