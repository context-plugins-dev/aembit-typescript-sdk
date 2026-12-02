import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  authorizationEventDtoInternalSchema,
  authorizationEventDtoSchema,
  type AuthorizationEventDto,
} from "./authorization-event-dto.js";

/** Page of Aembit Access Authorization Events */
export type AuthorizationEventListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Aembit Audit Logs */
  recordsTotal?: number;
  /** Page of Aembit Access Authorization Events */
  authorizationEvents?: AuthorizationEventDto[] | null;
};

const authorizationEventListDtoProperties: s.Shape<AuthorizationEventListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  authorizationEvents: s.optionalNullable(s.array(s.lazy(() => authorizationEventDtoInternalSchema))),
};

export const authorizationEventListDtoInternalSchema: Schema<AuthorizationEventListDto> =
  s.object<AuthorizationEventListDto>(authorizationEventListDtoProperties);

export const authorizationEventListDtoSchema: Schema<AuthorizationEventListDto> = s.lazySchema(() =>
  s.object<AuthorizationEventListDto>({
    ...authorizationEventListDtoProperties,
    authorizationEvents: s.optionalNullable(s.array(s.lazy(() => authorizationEventDtoSchema))),
  }),
);
