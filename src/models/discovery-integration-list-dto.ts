import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  discoveryIntegrationDtoInternalSchema,
  discoveryIntegrationDtoSchema,
  type DiscoveryIntegrationDto,
} from "./discovery-integration-dto.js";

/** Page of Integrations */
export type DiscoveryIntegrationListDto = {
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
  integrations?: DiscoveryIntegrationDto[] | null;
};

const discoveryIntegrationListDtoProperties: s.Shape<DiscoveryIntegrationListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  integrations: s.optionalNullable(s.array(s.lazy(() => discoveryIntegrationDtoInternalSchema))),
};

export const discoveryIntegrationListDtoInternalSchema: Schema<DiscoveryIntegrationListDto> =
  s.object<DiscoveryIntegrationListDto>(discoveryIntegrationListDtoProperties);

export const discoveryIntegrationListDtoSchema: Schema<DiscoveryIntegrationListDto> = s.lazySchema(() =>
  s.object<DiscoveryIntegrationListDto>({
    ...discoveryIntegrationListDtoProperties,
    integrations: s.optionalNullable(s.array(s.lazy(() => discoveryIntegrationDtoSchema))),
  }),
);
