import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeUsernamePasswordUIV2DTO. */
export type CpTypeUsernamePasswordUiv2Dto = {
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
  /** Username */
  username: string;
  /** Password. Set to null on updates if not wish to change it */
  password: string;
};

const cpTypeUsernamePasswordUiv2DtoProperties: s.Shape<CpTypeUsernamePasswordUiv2Dto> = {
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
  username: s.string(),
  password: s.string(),
};

export const cpTypeUsernamePasswordUiv2DtoInternalSchema: Schema<CpTypeUsernamePasswordUiv2Dto> =
  s.object<CpTypeUsernamePasswordUiv2Dto>(cpTypeUsernamePasswordUiv2DtoProperties);

export const cpTypeUsernamePasswordUiv2DtoSchema: Schema<CpTypeUsernamePasswordUiv2Dto> = s.lazySchema(() =>
  s.object<CpTypeUsernamePasswordUiv2Dto>({
    ...cpTypeUsernamePasswordUiv2DtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    username: s.string().check(s.minLength(1)),
    password: s.string().check(s.minLength(1)),
  }),
);
