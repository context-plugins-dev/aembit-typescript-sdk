import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeJWTTokenV2DTO. */
export type CpTypeJwtTokenV2Dto = {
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
  /** Token configuration type. Accepted value: 'snowflake' */
  tokenConfiguration: string;
  /** Access token lifetime (in seconds) */
  lifetime: number;
  /** Token signing algorithm. Accepted value: 'RS256' */
  algorithmType: string;
  /** Issuer of the access token */
  issuer: string;
  /** Subject of the access token */
  subject: string;
  keyContent?: string | null;
  privateKey?: string | null;
};

const cpTypeJwtTokenV2DtoProperties: s.Shape<CpTypeJwtTokenV2Dto> = {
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
  tokenConfiguration: s.string(),
  lifetime: s.int(),
  algorithmType: s.string(),
  issuer: s.string(),
  subject: s.string(),
  keyContent: s.optionalNullable(s.string()),
  privateKey: s.optionalNullable(s.string()),
};

export const cpTypeJwtTokenV2DtoInternalSchema: Schema<CpTypeJwtTokenV2Dto> = s.object<CpTypeJwtTokenV2Dto>(
  cpTypeJwtTokenV2DtoProperties,
);

export const cpTypeJwtTokenV2DtoSchema: Schema<CpTypeJwtTokenV2Dto> = s.lazySchema(() =>
  s.object<CpTypeJwtTokenV2Dto>({
    ...cpTypeJwtTokenV2DtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    tokenConfiguration: s.string().check(s.minLength(1)),
    algorithmType: s.string().check(s.minLength(1)),
    issuer: s.string().check(s.minLength(1)),
    subject: s.string().check(s.minLength(1)),
  }),
);
