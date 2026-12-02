import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Credential Provider associated with this Access Policy */
export type CredentialProviderDto1 = {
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
  /** Credential Provider Type (e.g. oauth-client-credential, username-password, etc.) */
  type: string;
  /** Credential Provider Role for use with Aembit Access Token type Credential Providers */
  roleId?: string | null;
  /** The Lifetime of a Credential Provider's credential value */
  lifetimeTimeSpanSeconds?: number;
  /** The expiration timestamp for a Credential Provider's credential value */
  lifetimeExpiration?: Date | null;
  /** JSON representation of the Credential Provider configuration details */
  providerDetailJson?: string | null;
  /** Access Policies associated with this Credential Provider */
  accessPolicyCount?: number;
};

const credentialProviderDto1Properties: s.Shape<CredentialProviderDto1> = {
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
  type: s.string(),
  roleId: s.optionalNullable(s.string()),
  lifetimeTimeSpanSeconds: s.optional(s.int()),
  lifetimeExpiration: s.optionalNullable(s.dateTime()),
  providerDetailJson: s.optionalNullable(s.string()),
  accessPolicyCount: s.optional(s.int()),
  _keysMap: {
    providerDetailJson: "providerDetailJSON",
  },
};

export const credentialProviderDto1InternalSchema: Schema<CredentialProviderDto1> =
  s.object<CredentialProviderDto1>(credentialProviderDto1Properties);

export const credentialProviderDto1Schema: Schema<CredentialProviderDto1> = s.lazySchema(() =>
  s.object<CredentialProviderDto1>({
    ...credentialProviderDto1Properties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    type: s.string().check(s.minLength(1)),
  }),
);
