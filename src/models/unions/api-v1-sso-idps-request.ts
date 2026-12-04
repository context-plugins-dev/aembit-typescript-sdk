import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  oidcIdentityProviderDtoInternalSchema,
  oidcIdentityProviderDtoSchema,
  type OidcIdentityProviderDto,
} from "../oidc-identity-provider-dto.js";
import {
  samlIdentityProviderDtoInternalSchema,
  samlIdentityProviderDtoSchema,
  type SamlIdentityProviderDto,
} from "../saml-identity-provider-dto.js";
import {
  ssoIdentityProviderDtoInternalSchema,
  ssoIdentityProviderDtoSchema,
  type SsoIdentityProviderDto,
} from "./sso-identity-provider-dto.js";

/** Individual SSO Identity Provider */
export type ApiV1SsoIdpsRequest = OidcIdentityProviderDto | SsoIdentityProviderDto | SamlIdentityProviderDto;

export const apiV1SsoIdpsRequestInternalSchema: Schema<ApiV1SsoIdpsRequest> = s.of<ApiV1SsoIdpsRequest>(
  s.union([
    s.lazy(() => oidcIdentityProviderDtoInternalSchema),
    s.lazy(() => ssoIdentityProviderDtoInternalSchema),
    s.lazy(() => samlIdentityProviderDtoInternalSchema),
  ]),
);

export const apiV1SsoIdpsRequestSchema: Schema<ApiV1SsoIdpsRequest> = s.lazySchema(() =>
  s.of<ApiV1SsoIdpsRequest>(
    s.union([
      s.lazy(() => oidcIdentityProviderDtoSchema),
      s.lazy(() => ssoIdentityProviderDtoSchema),
      s.lazy(() => samlIdentityProviderDtoSchema),
    ]),
  ),
);
