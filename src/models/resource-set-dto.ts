import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { roleDtoInternalSchema, roleDtoSchema, type RoleDto } from "./role-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Individual Resource Set */
export type ResourceSetDto = {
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
  /** Server Workloads associated with this Resource Set */
  serverWorkloadCount?: number | null;
  /** Client Workloads associated with this Resource Set */
  clientWorkloadCount?: number | null;
  /** Access Policies associated with this Resource Set */
  accessPolicyCount?: number | null;
  /** Trust Providers associated with this Resource Set */
  trustProviderCount?: number | null;
  /** Access Conditions associated with this Resource Set */
  accessConditionCount?: number | null;
  /** Credential Providers associated with this Resource Set */
  credentialProviderCount?: number | null;
  /** Roles associated with this Resource Set */
  roles?: string[] | null;
  /** Details of the Roles associated with this Resource Set */
  rolesDetails?: RoleDto[] | null;
  /** Users associated with this Resource Set */
  users?: string[] | null;
  /** Standalone Certificate Authority associated with this Resource Set */
  standaloneCertificateAuthority?: string | null;
};

const resourceSetDtoProperties: s.Shape<ResourceSetDto> = {
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  serverWorkloadCount: s.optionalNullable(s.int()),
  clientWorkloadCount: s.optionalNullable(s.int()),
  accessPolicyCount: s.optionalNullable(s.int()),
  trustProviderCount: s.optionalNullable(s.int()),
  accessConditionCount: s.optionalNullable(s.int()),
  credentialProviderCount: s.optionalNullable(s.int()),
  roles: s.optionalNullable(s.array(s.string())),
  rolesDetails: s.optionalNullable(s.array(s.lazy(() => roleDtoInternalSchema))),
  users: s.optionalNullable(s.array(s.string())),
  standaloneCertificateAuthority: s.optionalNullable(s.string()),
};

export const resourceSetDtoInternalSchema: Schema<ResourceSetDto> =
  s.object<ResourceSetDto>(resourceSetDtoProperties);

export const resourceSetDtoSchema: Schema<ResourceSetDto> = s.lazySchema(() =>
  s.object<ResourceSetDto>({
    ...resourceSetDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    rolesDetails: s.optionalNullable(s.array(s.lazy(() => roleDtoSchema))),
  }),
);
