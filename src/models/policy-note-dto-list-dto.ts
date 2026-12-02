import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { policyNoteDtoInternalSchema, policyNoteDtoSchema, type PolicyNoteDto } from "./policy-note-dto.js";

export type PolicyNoteDtoListDto = {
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
  entities?: PolicyNoteDto[] | null;
};

const policyNoteDtoListDtoProperties: s.Shape<PolicyNoteDtoListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  entities: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoInternalSchema))),
};

export const policyNoteDtoListDtoInternalSchema: Schema<PolicyNoteDtoListDto> =
  s.object<PolicyNoteDtoListDto>(policyNoteDtoListDtoProperties);

export const policyNoteDtoListDtoSchema: Schema<PolicyNoteDtoListDto> = s.lazySchema(() =>
  s.object<PolicyNoteDtoListDto>({
    ...policyNoteDtoListDtoProperties,
    entities: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoSchema))),
  }),
);
