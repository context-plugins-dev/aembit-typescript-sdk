import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { trustProviderSecretDtoSchema, type TrustProviderSecretDto } from "./trust-provider-secret-dto.js";

export type TrustProviderSecretDtoListDto = {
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
  entities?: TrustProviderSecretDto[] | null;
};

export const trustProviderSecretDtoListDtoSchema: Schema<TrustProviderSecretDtoListDto> =
  s.object<TrustProviderSecretDtoListDto>({
    page: s.optional(s.int()),
    perPage: s.optional(s.int()),
    order: s.optionalNullable(s.string()),
    statusCode: s.optional(s.int()),
    recordsTotal: s.optional(s.int()),
    entities: s.optionalNullable(s.array(s.lazy(() => trustProviderSecretDtoSchema))),
  });
