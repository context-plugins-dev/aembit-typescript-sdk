import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { userDtoInternalSchema, userDtoSchema, type UserDto } from "./user-dto.js";

export type UserListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  statusCode?: number;
  recordsTotal?: number;
  users?: UserDto[] | null;
};

const userListDtoProperties: s.Shape<UserListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  users: s.optionalNullable(s.array(s.lazy(() => userDtoInternalSchema))),
};

export const userListDtoInternalSchema: Schema<UserListDto> = s.object<UserListDto>(userListDtoProperties);

export const userListDtoSchema: Schema<UserListDto> = s.lazySchema(() =>
  s.object<UserListDto>({
    ...userListDtoProperties,
    users: s.optionalNullable(s.array(s.lazy(() => userDtoSchema))),
  }),
);
