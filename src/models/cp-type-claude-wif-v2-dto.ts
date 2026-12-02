import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeClaudeWifV2DTO. */
export type CpTypeClaudeWifV2Dto = {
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
  /** Federation Rule ID */
  federationRuleId: string;
  /** Organization ID */
  organizationId: string;
  /** Service Account ID */
  serviceAccountId: string;
  /** Workspace ID */
  workspaceId?: string | null;
  /** Audience */
  audience?: string | null;
  /** Scope */
  scope: string;
  /** Access token lifetime (in seconds) */
  lifetime?: number | null;
};

const cpTypeClaudeWifV2DtoProperties: s.Shape<CpTypeClaudeWifV2Dto> = {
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
  federationRuleId: s.string(),
  organizationId: s.string(),
  serviceAccountId: s.string(),
  workspaceId: s.optionalNullable(s.string()),
  audience: s.optionalNullable(s.string()),
  scope: s.string(),
  lifetime: s.optionalNullable(s.int()),
};

export const cpTypeClaudeWifV2DtoInternalSchema: Schema<CpTypeClaudeWifV2Dto> =
  s.object<CpTypeClaudeWifV2Dto>(cpTypeClaudeWifV2DtoProperties);

export const cpTypeClaudeWifV2DtoSchema: Schema<CpTypeClaudeWifV2Dto> = s.lazySchema(() =>
  s.object<CpTypeClaudeWifV2Dto>({
    ...cpTypeClaudeWifV2DtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    federationRuleId: s.string().check(s.minLength(1), s.pattern("^fdrl_.+$")),
    organizationId: s
      .string()
      .check(s.minLength(1), s.pattern("^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$")),
    serviceAccountId: s.string().check(s.minLength(1), s.pattern("^svac_.+$")),
    workspaceId: s.optionalNullable(s.string().check(s.pattern("^wrkspc_.+$"))),
    scope: s.string().check(s.minLength(1)),
    lifetime: s.optionalNullable(s.int().check(s.gte(300), s.lte(43200))),
  }),
);
