import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  cpTypeOAuth2CustomParametersSchema,
  type CpTypeOAuth2CustomParameters,
} from "./cp-type-oauth2-custom-parameters.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeOAuth2ClientCredentialsUIV2DTO. */
export type CpTypeOAuth2ClientCredentialsUiv2Dto = {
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
  /** OAuth Token URL for handling token requests */
  url: string;
  /** Defines how credential would be transmitted. Accepted value: 'postBody', 'authHeader' */
  credentialStyle?: string | null;
};

const cpTypeOAuth2ClientCredentialsUiv2DtoProperties: s.Shape<CpTypeOAuth2ClientCredentialsUiv2Dto> = {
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
  url: s.string(),
  credentialStyle: s.optionalNullable(s.string()),
  _keysMap: {
    clientId: "clientID",
  },
};

export const cpTypeOAuth2ClientCredentialsUiv2DtoInternalSchema: Schema<CpTypeOAuth2ClientCredentialsUiv2Dto> =
  s.object<CpTypeOAuth2ClientCredentialsUiv2Dto>(cpTypeOAuth2ClientCredentialsUiv2DtoProperties);

export const cpTypeOAuth2ClientCredentialsUiv2DtoSchema: Schema<CpTypeOAuth2ClientCredentialsUiv2Dto> =
  s.lazySchema(() =>
    s.object<CpTypeOAuth2ClientCredentialsUiv2Dto>({
      ...cpTypeOAuth2ClientCredentialsUiv2DtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      clientId: s.string().check(s.minLength(1)),
      url: s.string().check(s.minLength(1)),
    }),
  );
