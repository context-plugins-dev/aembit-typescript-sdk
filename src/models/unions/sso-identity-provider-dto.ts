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

/** Individual SSO Identity Provider */
export type SsoIdentityProviderDto =
  | (OidcIdentityProviderDto & { type: "OIDCv1" })
  | (SamlIdentityProviderDto & { type: "SAMLv2" });

export const ssoIdentityProviderDtoInternalSchema: Schema<SsoIdentityProviderDto> =
  s.discriminatedUnion<SsoIdentityProviderDto>("type", {
    OIDCv1: oidcIdentityProviderDtoInternalSchema,
    SAMLv2: samlIdentityProviderDtoInternalSchema,
  });

export const ssoIdentityProviderDtoSchema: Schema<SsoIdentityProviderDto> = s.lazySchema(() =>
  s.discriminatedUnion<SsoIdentityProviderDto>("type", {
    OIDCv1: oidcIdentityProviderDtoSchema,
    SAMLv2: samlIdentityProviderDtoSchema,
  }),
);
