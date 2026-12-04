import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { jsonNodeSchema, type JsonNode } from "./json-node.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Integration Entity used by this Access Condition */
export type IntegrationDtoAccessConditionDto = {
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
  type: string;
  syncFrequencySeconds: number;
  lastSync?: Date | null;
  lastSyncStatus?: string | null;
  endpoint: string;
  integrationJson: Record<string, JsonNode>;
  accessConditionsCount?: number;
};

const integrationDtoAccessConditionDtoProperties: s.Shape<IntegrationDtoAccessConditionDto> = {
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
  syncFrequencySeconds: s.int(),
  lastSync: s.optionalNullable(s.dateTime()),
  lastSyncStatus: s.optionalNullable(s.string()),
  endpoint: s.string(),
  integrationJson: s.record(
    s.string(),
    s.lazy(() => jsonNodeSchema),
  ),
  accessConditionsCount: s.optional(s.int()),
  _keysMap: {
    integrationJson: "integrationJSON",
  },
};

export const integrationDtoAccessConditionDtoInternalSchema: Schema<IntegrationDtoAccessConditionDto> =
  s.object<IntegrationDtoAccessConditionDto>(integrationDtoAccessConditionDtoProperties);

export const integrationDtoAccessConditionDtoSchema: Schema<IntegrationDtoAccessConditionDto> = s.lazySchema(
  () =>
    s.object<IntegrationDtoAccessConditionDto>({
      ...integrationDtoAccessConditionDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      type: s.string().check(s.minLength(1)),
      syncFrequencySeconds: s.int().check(s.gte(300), s.lte(3600)),
      endpoint: s.string().check(s.minLength(1)),
    }),
);
