import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { oidcClientAuthTypeSchema, type OidcClientAuthType } from "./oidc-client-auth-type.js";
import {
  ssoStatementRoleMappingDtoSchema,
  type SsoStatementRoleMappingDto,
} from "./sso-statement-role-mapping-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of SSOIdentityProviderDTO, OidcIdentityProviderDTO. */
export type OidcIdentityProviderDto = {
  /** Type of the remote SSO Identity Provider (e.g. SAMLv2 (default) or OIDCv1) */
  type?: string | null;
  externalId?: string;
  /** Name of the Entity */
  name: string;
  /** Description of the Entity */
  description?: string | null;
  /** True/False value that determines if this entity is Active or Disabled */
  isActive: boolean;
  tags?: TagDto[] | null;
  createdAt?: Date;
  modifiedAt?: Date | null;
  createdBy?: string | null;
  modifiedBy?: string | null;
  /** Collection of mappings of SAML attributes to Aembit roles */
  ssoStatementRoleMappings?: SsoStatementRoleMappingDto[] | null;
  /** Whether user access via this Identity Provider is enabled */
  userAccessEnabled?: boolean;
  oidcBaseUrl: string;
  clientId: string;
  scopes: string;
  authType: OidcClientAuthType;
  clientSecret?: string | null;
  pkceRequired?: boolean;
  aembitRedirectUrl?: string | null;
  aembitJwksUrl?: string | null;
};

const oidcIdentityProviderDtoProperties: s.Shape<OidcIdentityProviderDto> = {
  type: s.optionalNullable(s.string()),
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  ssoStatementRoleMappings: s.optionalNullable(s.array(s.lazy(() => ssoStatementRoleMappingDtoSchema))),
  userAccessEnabled: s.optional(s.boolean()),
  oidcBaseUrl: s.string(),
  clientId: s.string(),
  scopes: s.string(),
  authType: oidcClientAuthTypeSchema,
  clientSecret: s.optionalNullable(s.string()),
  pkceRequired: s.optional(s.boolean()),
  aembitRedirectUrl: s.optionalNullable(s.string()),
  aembitJwksUrl: s.optionalNullable(s.string()),
  _keysMap: {
    oidcBaseUrl: "oidcBaseURL",
  },
};

export const oidcIdentityProviderDtoInternalSchema: Schema<OidcIdentityProviderDto> =
  s.object<OidcIdentityProviderDto>(oidcIdentityProviderDtoProperties);

export const oidcIdentityProviderDtoSchema: Schema<OidcIdentityProviderDto> = s.lazySchema(() =>
  s.object<OidcIdentityProviderDto>({
    ...oidcIdentityProviderDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    oidcBaseUrl: s.string().check(s.minLength(1)),
    clientId: s.string().check(s.minLength(1)),
    scopes: s.string().check(s.minLength(1)),
  }),
);
