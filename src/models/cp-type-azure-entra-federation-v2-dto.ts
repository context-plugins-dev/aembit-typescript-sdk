import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPTypeAzureEntraFederationV2DTO. */
export type CpTypeAzureEntraFederationV2Dto = {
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
  /** Audience for the access token */
  audience: string;
  /** Subject for the access token */
  subject: string;
  /** Scope for the access token */
  scope: string;
  /** Azure tenant ID */
  azureTenant: string;
  /** Azure client ID */
  clientId: string;
};

const cpTypeAzureEntraFederationV2DtoProperties: s.Shape<CpTypeAzureEntraFederationV2Dto> = {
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
  audience: s.string(),
  subject: s.string(),
  scope: s.string(),
  azureTenant: s.string(),
  clientId: s.string(),
};

export const cpTypeAzureEntraFederationV2DtoInternalSchema: Schema<CpTypeAzureEntraFederationV2Dto> =
  s.object<CpTypeAzureEntraFederationV2Dto>(cpTypeAzureEntraFederationV2DtoProperties);

export const cpTypeAzureEntraFederationV2DtoSchema: Schema<CpTypeAzureEntraFederationV2Dto> = s.lazySchema(
  () =>
    s.object<CpTypeAzureEntraFederationV2Dto>({
      ...cpTypeAzureEntraFederationV2DtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      audience: s.string().check(s.minLength(1)),
      subject: s.string().check(s.minLength(1)),
      scope: s.string().check(s.minLength(1)),
      azureTenant: s.string().check(s.minLength(1)),
      clientId: s.string().check(s.minLength(1)),
    }),
);
