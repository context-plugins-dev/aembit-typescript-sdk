import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { getPolicyDtoInternalSchema, getPolicyDtoSchema, type GetPolicyDto } from "./get-policy-dto.js";

export type GetPolicyDtoListDto = {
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
  entities?: GetPolicyDto[] | null;
};

const getPolicyDtoListDtoProperties: s.Shape<GetPolicyDtoListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  entities: s.optionalNullable(s.array(s.lazy(() => getPolicyDtoInternalSchema))),
};

export const getPolicyDtoListDtoInternalSchema: Schema<GetPolicyDtoListDto> = s.object<GetPolicyDtoListDto>(
  getPolicyDtoListDtoProperties,
);

export const getPolicyDtoListDtoSchema: Schema<GetPolicyDtoListDto> = s.lazySchema(() =>
  s.object<GetPolicyDtoListDto>({
    ...getPolicyDtoListDtoProperties,
    entities: s.optionalNullable(s.array(s.lazy(() => getPolicyDtoSchema))),
  }),
);
