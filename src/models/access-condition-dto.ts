import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  integrationDtoAccessConditionDtoInternalSchema,
  integrationDtoAccessConditionDtoSchema,
  type IntegrationDtoAccessConditionDto,
} from "./integration-dto-access-condition-dto.js";
import { jsonNodeSchema, type JsonNode } from "./json-node.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** DTO of an individual Access Condition for enforcement during Access Policy evaluation */
export type AccessConditionDto = {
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
  integration?: IntegrationDtoAccessConditionDto;
  /** Rules which are enforced by the Access Condition */
  conditions: Record<string, JsonNode>;
  /** Access Policies associated with this Access Condition */
  accessPolicyCount?: number;
  integrationType?: string | null;
};

const accessConditionDtoProperties: s.Shape<AccessConditionDto> = {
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
  integration: s.optional(s.lazy(() => integrationDtoAccessConditionDtoInternalSchema)),
  conditions: s.record(
    s.string(),
    s.lazy(() => jsonNodeSchema),
  ),
  accessPolicyCount: s.optional(s.int()),
  integrationType: s.optionalNullable(s.string()),
  _keysMap: {
    integrationId: "integrationID",
  },
};

export const accessConditionDtoInternalSchema: Schema<AccessConditionDto> = s.object<AccessConditionDto>(
  accessConditionDtoProperties,
);

export const accessConditionDtoSchema: Schema<AccessConditionDto> = s.lazySchema(() =>
  s.object<AccessConditionDto>({
    ...accessConditionDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    integration: s.optional(s.lazy(() => integrationDtoAccessConditionDtoSchema)),
  }),
);
