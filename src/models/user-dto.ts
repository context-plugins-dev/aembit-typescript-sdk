import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { roleDtoInternalSchema, roleDtoSchema, type RoleDto } from "./role-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import { userTokensDtoSchema, type UserTokensDto } from "./user-tokens-dto.js";

export type UserDto = {
  email: string;
  externalId?: string;
  roles?: string[] | null;
  rolesDetails?: RoleDto[] | null;
  firstName: string;
  lastName: string;
  phoneNumber?: string | null;
  createdAt?: Date;
  isActive?: boolean;
  twoFactorEnabled?: boolean;
  isLocked?: boolean;
  tags?: TagDto[] | null;
  userTokens?: UserTokensDto[] | null;
};

const userDtoProperties: s.Shape<UserDto> = {
  email: s.string(),
  externalId: s.optional(s.string()),
  roles: s.optionalNullable(s.array(s.string())),
  rolesDetails: s.optionalNullable(s.array(s.lazy(() => roleDtoInternalSchema))),
  firstName: s.string(),
  lastName: s.string(),
  phoneNumber: s.optionalNullable(s.string()),
  createdAt: s.optional(s.dateTime()),
  isActive: s.optional(s.boolean()),
  twoFactorEnabled: s.optional(s.boolean()),
  isLocked: s.optional(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  userTokens: s.optionalNullable(s.array(s.lazy(() => userTokensDtoSchema))),
};

export const userDtoInternalSchema: Schema<UserDto> = s.object<UserDto>(userDtoProperties);

export const userDtoSchema: Schema<UserDto> = s.lazySchema(() =>
  s.object<UserDto>({
    ...userDtoProperties,
    email: s.string().check(s.minLength(1), s.email()),
    rolesDetails: s.optionalNullable(s.array(s.lazy(() => roleDtoSchema))),
    firstName: s.string().check(s.minLength(2), s.maxLength(64)),
    lastName: s.string().check(s.minLength(2), s.maxLength(64)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
