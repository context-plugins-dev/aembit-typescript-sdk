import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { roleDtoInternalSchema, roleDtoSchema, type RoleDto } from "./role-dto.js";

/** Page of Roles */
export type RoleListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Roles */
  recordsTotal?: number;
  /** Page of Roles */
  roles?: RoleDto[] | null;
};

const roleListDtoProperties: s.Shape<RoleListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  roles: s.optionalNullable(s.array(s.lazy(() => roleDtoInternalSchema))),
};

export const roleListDtoInternalSchema: Schema<RoleListDto> = s.object<RoleListDto>(roleListDtoProperties);

export const roleListDtoSchema: Schema<RoleListDto> = s.lazySchema(() =>
  s.object<RoleListDto>({
    ...roleListDtoProperties,
    roles: s.optionalNullable(s.array(s.lazy(() => roleDtoSchema))),
  }),
);
