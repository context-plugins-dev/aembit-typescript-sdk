import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeOpenAiWifV2DTO. */
export type CpTypeOpenAiWifV2Dto = {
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
  /** Identity Provider ID */
  identityProviderId: string;
  /** Service Account ID */
  serviceAccountId: string;
  /** Audience */
  audience?: string | null;
};

const cpTypeOpenAiWifV2DtoProperties: s.Shape<CpTypeOpenAiWifV2Dto> = {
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
  identityProviderId: s.string(),
  serviceAccountId: s.string(),
  audience: s.optionalNullable(s.string()),
};

export const cpTypeOpenAiWifV2DtoInternalSchema: Schema<CpTypeOpenAiWifV2Dto> =
  s.object<CpTypeOpenAiWifV2Dto>(cpTypeOpenAiWifV2DtoProperties);

export const cpTypeOpenAiWifV2DtoSchema: Schema<CpTypeOpenAiWifV2Dto> = s.lazySchema(() =>
  s.object<CpTypeOpenAiWifV2Dto>({
    ...cpTypeOpenAiWifV2DtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    identityProviderId: s.string().check(s.minLength(1), s.pattern("^idp_.+$")),
    serviceAccountId: s.string().check(s.minLength(1), s.pattern("^user-.+$")),
  }),
);
