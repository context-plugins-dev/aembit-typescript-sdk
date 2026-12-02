import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { permissionDtoSchema, type PermissionDto } from "./permission-dto.js";
import {
  resourceSetDtoInternalSchema,
  resourceSetDtoSchema,
  type ResourceSetDto,
} from "./resource-set-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Individual Role */
export type RoleDto = {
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
  /** Number of Users associated with this Role */
  usersCount?: number;
  /** Number of Credential Providers associated with this Role */
  credentialProvidersCount?: number;
  /** True if this is a system included Role (e.g. SuperAdmin or Auditor) */
  isSystem?: boolean;
  /** Permissions assigned to this Role */
  permissions?: PermissionDto[] | null;
  /** Resource Sets assigned to this Role */
  resourceSets?: ResourceSetDto[] | null;
};

const roleDtoProperties: s.Shape<RoleDto> = {
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  usersCount: s.optional(s.int()),
  credentialProvidersCount: s.optional(s.int()),
  isSystem: s.optional(s.boolean()),
  permissions: s.optionalNullable(s.array(s.lazy(() => permissionDtoSchema))),
  resourceSets: s.optionalNullable(s.array(s.lazy(() => resourceSetDtoInternalSchema))),
};

export const roleDtoInternalSchema: Schema<RoleDto> = s.object<RoleDto>(roleDtoProperties);

export const roleDtoSchema: Schema<RoleDto> = s.lazySchema(() =>
  s.object<RoleDto>({
    ...roleDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    resourceSets: s.optionalNullable(s.array(s.lazy(() => resourceSetDtoSchema))),
  }),
);
