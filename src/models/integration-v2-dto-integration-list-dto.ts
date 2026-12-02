import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { integrationInternalSchema, integrationSchema, type Integration } from "./unions/integration.js";

/** Page of Integrations */
export type IntegrationV2DtoIntegrationListDto = {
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
  integrations?: Integration[] | null;
};

const integrationV2DtoIntegrationListDtoProperties: s.Shape<IntegrationV2DtoIntegrationListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  integrations: s.optionalNullable(s.array(s.lazy(() => integrationInternalSchema))),
};

export const integrationV2DtoIntegrationListDtoInternalSchema: Schema<IntegrationV2DtoIntegrationListDto> =
  s.object<IntegrationV2DtoIntegrationListDto>(integrationV2DtoIntegrationListDtoProperties);

export const integrationV2DtoIntegrationListDtoSchema: Schema<IntegrationV2DtoIntegrationListDto> =
  s.lazySchema(() =>
    s.object<IntegrationV2DtoIntegrationListDto>({
      ...integrationV2DtoIntegrationListDtoProperties,
      integrations: s.optionalNullable(s.array(s.lazy(() => integrationSchema))),
    }),
  );
