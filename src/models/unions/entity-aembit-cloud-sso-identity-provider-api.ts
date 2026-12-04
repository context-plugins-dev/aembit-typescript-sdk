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
export type EntityAembitCloudSsoIdentityProviderApi =
  | OidcIdentityProviderDto
  | SsoIdentityProviderDto
  | SamlIdentityProviderDto;

export const entityAembitCloudSsoIdentityProviderApiInternalSchema: Schema<EntityAembitCloudSsoIdentityProviderApi> =
  s.of<EntityAembitCloudSsoIdentityProviderApi>(
    s.union([
      s.lazy(() => oidcIdentityProviderDtoInternalSchema),
      s.lazy(() => ssoIdentityProviderDtoInternalSchema),
      s.lazy(() => samlIdentityProviderDtoInternalSchema),
    ]),
  );

export const entityAembitCloudSsoIdentityProviderApiSchema: Schema<EntityAembitCloudSsoIdentityProviderApi> =
  s.lazySchema(() =>
    s.of<EntityAembitCloudSsoIdentityProviderApi>(
      s.union([
        s.lazy(() => oidcIdentityProviderDtoSchema),
        s.lazy(() => ssoIdentityProviderDtoSchema),
        s.lazy(() => samlIdentityProviderDtoSchema),
      ]),
    ),
  );
