import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  entityAembitCloudSsoIdentityProviderApiInternalSchema,
  entityAembitCloudSsoIdentityProviderApiSchema,
  type EntityAembitCloudSsoIdentityProviderApi,
} from "./unions/entity-aembit-cloud-sso-identity-provider-api.js";

export type SsoIdentityProviderDtoListDto = {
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
  entities?: EntityAembitCloudSsoIdentityProviderApi[] | null;
};

const ssoIdentityProviderDtoListDtoProperties: s.Shape<SsoIdentityProviderDtoListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  entities: s.optionalNullable(s.array(s.lazy(() => entityAembitCloudSsoIdentityProviderApiInternalSchema))),
};

export const ssoIdentityProviderDtoListDtoInternalSchema: Schema<SsoIdentityProviderDtoListDto> =
  s.object<SsoIdentityProviderDtoListDto>(ssoIdentityProviderDtoListDtoProperties);

export const ssoIdentityProviderDtoListDtoSchema: Schema<SsoIdentityProviderDtoListDto> = s.lazySchema(() =>
  s.object<SsoIdentityProviderDtoListDto>({
    ...ssoIdentityProviderDtoListDtoProperties,
    entities: s.optionalNullable(s.array(s.lazy(() => entityAembitCloudSsoIdentityProviderApiSchema))),
  }),
);
