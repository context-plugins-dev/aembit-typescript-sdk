import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of IntegrationV2DTO, CrowdStrikeIntegrationDTO. */
export type CrowdStrikeIntegrationDto = {
  integrationType?: string;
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
  accessConditionsCount?: number;
  clientId?: string | null;
  tokenUrl?: string | null;
  clientSecret?: string | null;
  audience?: string | null;
};

const crowdStrikeIntegrationDtoProperties: s.Shape<CrowdStrikeIntegrationDto> = {
  integrationType: s.optional(s.string()),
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
  accessConditionsCount: s.optional(s.int()),
  clientId: s.optionalNullable(s.string()),
  tokenUrl: s.optionalNullable(s.string()),
  clientSecret: s.optionalNullable(s.string()),
  audience: s.optionalNullable(s.string()),
};

export const crowdStrikeIntegrationDtoInternalSchema: Schema<CrowdStrikeIntegrationDto> =
  s.object<CrowdStrikeIntegrationDto>(crowdStrikeIntegrationDtoProperties);

export const crowdStrikeIntegrationDtoSchema: Schema<CrowdStrikeIntegrationDto> = s.lazySchema(() =>
  s.object<CrowdStrikeIntegrationDto>({
    ...crowdStrikeIntegrationDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    type: s.string().check(s.minLength(1)),
    syncFrequencySeconds: s.int().check(s.gte(300), s.lte(3600)),
    endpoint: s.string().check(s.minLength(1)),
  }),
);
