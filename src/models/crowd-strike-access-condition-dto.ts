import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import { integrationInternalSchema, integrationSchema, type Integration } from "./unions/integration.js";

/** All Of AccessConditionV2DTO, CrowdStrikeAccessConditionDTO. */
export type CrowdStrikeAccessConditionDto = {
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
  matchLocalIp?: boolean;
  matchHostname?: boolean;
  matchMacAddress?: boolean;
  matchSerialNumber?: boolean;
  preventRestrictedFunctionalityMode?: boolean;
};

const crowdStrikeAccessConditionDtoProperties: s.Shape<CrowdStrikeAccessConditionDto> = {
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
  matchLocalIp: s.optional(s.boolean()),
  matchHostname: s.optional(s.boolean()),
  matchMacAddress: s.optional(s.boolean()),
  matchSerialNumber: s.optional(s.boolean()),
  preventRestrictedFunctionalityMode: s.optional(s.boolean()),
  _keysMap: {
    integrationId: "integrationID",
    matchLocalIp: "matchLocalIP",
  },
};

export const crowdStrikeAccessConditionDtoInternalSchema: Schema<CrowdStrikeAccessConditionDto> =
  s.object<CrowdStrikeAccessConditionDto>(crowdStrikeAccessConditionDtoProperties);

export const crowdStrikeAccessConditionDtoSchema: Schema<CrowdStrikeAccessConditionDto> = s.lazySchema(() =>
  s.object<CrowdStrikeAccessConditionDto>({
    ...crowdStrikeAccessConditionDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    integration: s.optionalNullable(s.lazy(() => integrationSchema)),
  }),
);
