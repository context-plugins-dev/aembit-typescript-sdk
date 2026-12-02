import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  cpTypeOAuth2CustomParametersSchema,
  type CpTypeOAuth2CustomParameters,
} from "./cp-type-oauth2-custom-parameters.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeOAuth2AuthorizationCodeUIV2DTO. */
export type CpTypeOAuth2AuthorizationCodeUiv2Dto = {
  type?: string;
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
  /** ID of the Resource Set in which this Access Entity exists */
  resourceSet: string;
  lifetimeTimeSpanSeconds?: number;
  lifetimeExpiration?: Date | null;
  /** Access Policies associated with this Credential Provider */
  accessPolicyCount?: number;
  /** OAuth Client ID */
  clientId: string;
  /** OAuth Client Secret */
  clientSecret?: string | null;
  /** OAuth Scopes */
  scope?: string | null;
  /** Custom Claims that are added to the Access Token */
  customParameters?: CpTypeOAuth2CustomParameters[] | null;
  /** OAuth well-known metadata endpoint */
  oAuthUrl: string;
  /** OAuth Authorization URL for handling authorization requests */
  authorizationUrl: string;
  /** OAuth Token URL for handling token requests */
  tokenUrl: string;
  /**
   * Introspection Url of the OAuth 2.0 introspection endpoint, used to validate and obtain metadata
   * about access tokens
   */
  introspectionUrl?: string | null;
  /** Indicates if Proof Key for Code Exchange (PKCE) protocol flow must be used */
  isPkceRequired?: boolean;
  /** The callback URL where the Authorization Server sends the Authorization Code */
  callBackUrl?: string | null;
  /**
   * Redirect URL after Aembit successfully completes OAuth authorization. Only available to Tenants
   * which are entitled - contact Aembit support if you require this functionality.
   */
  finalCallbackUrl?: string | null;
  /**
   * Authorization URL to be used for authorization of the Credential Provider by a privileged user
   */
  userAuthorizationUrl?: string | null;
  /** State parameter to maintain state between the authorization request and callback */
  state?: string | null;
};

const cpTypeOAuth2AuthorizationCodeUiv2DtoProperties: s.Shape<CpTypeOAuth2AuthorizationCodeUiv2Dto> = {
  type: s.optional(s.string()),
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  resourceSet: s.string(),
  lifetimeTimeSpanSeconds: s.optional(s.int()),
  lifetimeExpiration: s.optionalNullable(s.dateTime()),
  accessPolicyCount: s.optional(s.int()),
  clientId: s.string(),
  clientSecret: s.optionalNullable(s.string()),
  scope: s.optionalNullable(s.string()),
  customParameters: s.optionalNullable(s.array(s.lazy(() => cpTypeOAuth2CustomParametersSchema))),
  oAuthUrl: s.string(),
  authorizationUrl: s.string(),
  tokenUrl: s.string(),
  introspectionUrl: s.optionalNullable(s.string()),
  isPkceRequired: s.optional(s.boolean()),
  callBackUrl: s.optionalNullable(s.string()),
  finalCallbackUrl: s.optionalNullable(s.string()),
  userAuthorizationUrl: s.optionalNullable(s.string()),
  state: s.optionalNullable(s.string()),
  _keysMap: {
    clientId: "clientID",
  },
};

export const cpTypeOAuth2AuthorizationCodeUiv2DtoInternalSchema: Schema<CpTypeOAuth2AuthorizationCodeUiv2Dto> =
  s.object<CpTypeOAuth2AuthorizationCodeUiv2Dto>(cpTypeOAuth2AuthorizationCodeUiv2DtoProperties);

export const cpTypeOAuth2AuthorizationCodeUiv2DtoSchema: Schema<CpTypeOAuth2AuthorizationCodeUiv2Dto> =
  s.lazySchema(() =>
    s.object<CpTypeOAuth2AuthorizationCodeUiv2Dto>({
      ...cpTypeOAuth2AuthorizationCodeUiv2DtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      clientId: s.string().check(s.minLength(1)),
      oAuthUrl: s.string().check(s.minLength(1)),
      authorizationUrl: s.string().check(s.minLength(1)),
      tokenUrl: s.string().check(s.minLength(1)),
    }),
  );
