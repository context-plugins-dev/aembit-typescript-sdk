import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listCredentialProviderIntegrationDtoInternalSchema,
  listCredentialProviderIntegrationDtoSchema,
  type ListCredentialProviderIntegrationDto,
} from "./list-credential-provider-integration-dto.js";

export type ListCredentialProviderIntegrationDtoListDto = {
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
  entities?: ListCredentialProviderIntegrationDto[] | null;
};

const listCredentialProviderIntegrationDtoListDtoProperties: s.Shape<ListCredentialProviderIntegrationDtoListDto> =
  {
    page: s.optional(s.int()),
    perPage: s.optional(s.int()),
    order: s.optionalNullable(s.string()),
    statusCode: s.optional(s.int()),
    recordsTotal: s.optional(s.int()),
    entities: s.optionalNullable(s.array(s.lazy(() => listCredentialProviderIntegrationDtoInternalSchema))),
  };

export const listCredentialProviderIntegrationDtoListDtoInternalSchema: Schema<ListCredentialProviderIntegrationDtoListDto> =
  s.object<ListCredentialProviderIntegrationDtoListDto>(
    listCredentialProviderIntegrationDtoListDtoProperties,
  );

export const listCredentialProviderIntegrationDtoListDtoSchema: Schema<ListCredentialProviderIntegrationDtoListDto> =
  s.lazySchema(() =>
    s.object<ListCredentialProviderIntegrationDtoListDto>({
      ...listCredentialProviderIntegrationDtoListDtoProperties,
      entities: s.optionalNullable(s.array(s.lazy(() => listCredentialProviderIntegrationDtoSchema))),
    }),
  );
