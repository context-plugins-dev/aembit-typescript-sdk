import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Integration details for 3rd party data used by Discovery */
export type DiscoveryIntegrationDto = {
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
  discoveryIntegrationJson: string;
};

const discoveryIntegrationDtoProperties: s.Shape<DiscoveryIntegrationDto> = {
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
  discoveryIntegrationJson: s.string(),
  _keysMap: {
    discoveryIntegrationJson: "discoveryIntegrationJSON",
  },
};

export const discoveryIntegrationDtoInternalSchema: Schema<DiscoveryIntegrationDto> =
  s.object<DiscoveryIntegrationDto>(discoveryIntegrationDtoProperties);

export const discoveryIntegrationDtoSchema: Schema<DiscoveryIntegrationDto> = s.lazySchema(() =>
  s.object<DiscoveryIntegrationDto>({
    ...discoveryIntegrationDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    type: s.string().check(s.minLength(1)),
    syncFrequencySeconds: s.int().check(s.gte(300), s.lte(3600)),
    endpoint: s.string().check(s.minLength(1)),
    discoveryIntegrationJson: s.string().check(s.minLength(1)),
  }),
);
