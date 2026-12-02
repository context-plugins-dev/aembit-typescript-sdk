import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  integrationDtoInternalSchema,
  integrationDtoSchema,
  type IntegrationDto,
} from "./integration-dto.js";

/** Page of Integrations */
export type IntegrationDtoIntegrationListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Integrations */
  recordsTotal?: number;
  /** Page of Integrations */
  integrations?: IntegrationDto[] | null;
};

const integrationDtoIntegrationListDtoProperties: s.Shape<IntegrationDtoIntegrationListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  integrations: s.optionalNullable(s.array(s.lazy(() => integrationDtoInternalSchema))),
};

export const integrationDtoIntegrationListDtoInternalSchema: Schema<IntegrationDtoIntegrationListDto> =
  s.object<IntegrationDtoIntegrationListDto>(integrationDtoIntegrationListDtoProperties);

export const integrationDtoIntegrationListDtoSchema: Schema<IntegrationDtoIntegrationListDto> = s.lazySchema(
  () =>
    s.object<IntegrationDtoIntegrationListDto>({
      ...integrationDtoIntegrationListDtoProperties,
      integrations: s.optionalNullable(s.array(s.lazy(() => integrationDtoSchema))),
    }),
);
