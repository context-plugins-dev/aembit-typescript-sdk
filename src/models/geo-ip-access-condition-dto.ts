import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  geoIpAccessConditionLocationDtoInternalSchema,
  geoIpAccessConditionLocationDtoSchema,
  type GeoIpAccessConditionLocationDto,
} from "./geo-ip-access-condition-location-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import { integrationInternalSchema, integrationSchema, type Integration } from "./unions/integration.js";

/** All Of AccessConditionV2DTO, GeoIPAccessConditionDTO. */
export type GeoIpAccessConditionDto = {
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
  /** ID of the Integration Entity used by this Access Condition */
  integrationId?: string;
  /** Integration Entity used by this Access Condition */
  integration?: Integration | null;
  maxLastSeenSeconds?: number;
  /** Access Policies associated with this Access Condition */
  accessPolicyCount?: number;
  locations?: GeoIpAccessConditionLocationDto[] | null;
};

const geoIpAccessConditionDtoProperties: s.Shape<GeoIpAccessConditionDto> = {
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
  integrationId: s.optional(s.string()),
  integration: s.optionalNullable(s.lazy(() => integrationInternalSchema)),
  maxLastSeenSeconds: s.optional(s.int()),
  accessPolicyCount: s.optional(s.int()),
  locations: s.optionalNullable(s.array(s.lazy(() => geoIpAccessConditionLocationDtoInternalSchema))),
  _keysMap: {
    integrationId: "integrationID",
  },
};

export const geoIpAccessConditionDtoInternalSchema: Schema<GeoIpAccessConditionDto> =
  s.object<GeoIpAccessConditionDto>(geoIpAccessConditionDtoProperties);

export const geoIpAccessConditionDtoSchema: Schema<GeoIpAccessConditionDto> = s.lazySchema(() =>
  s.object<GeoIpAccessConditionDto>({
    ...geoIpAccessConditionDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    integration: s.optionalNullable(s.lazy(() => integrationSchema)),
    locations: s.optionalNullable(s.array(s.lazy(() => geoIpAccessConditionLocationDtoSchema))),
  }),
);
