import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  trustProviderDtoInternalSchema,
  trustProviderDtoSchema,
  type TrustProviderDto,
} from "./trust-provider-dto.js";

/** Page of Trust Providers */
export type TrustProviderListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Trust Providers */
  recordsTotal?: number;
  /** Page of Trust Providers */
  trustProviders?: TrustProviderDto[] | null;
};

const trustProviderListDtoProperties: s.Shape<TrustProviderListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  trustProviders: s.optionalNullable(s.array(s.lazy(() => trustProviderDtoInternalSchema))),
};

export const trustProviderListDtoInternalSchema: Schema<TrustProviderListDto> =
  s.object<TrustProviderListDto>(trustProviderListDtoProperties);

export const trustProviderListDtoSchema: Schema<TrustProviderListDto> = s.lazySchema(() =>
  s.object<TrustProviderListDto>({
    ...trustProviderListDtoProperties,
    trustProviders: s.optionalNullable(s.array(s.lazy(() => trustProviderDtoSchema))),
  }),
);
