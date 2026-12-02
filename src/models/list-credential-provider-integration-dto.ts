import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  credentialProviderIntegrationTypeSchema,
  type CredentialProviderIntegrationType,
} from "./credential-provider-integration-type.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Page of Credential Provider Integrations */
export type ListCredentialProviderIntegrationDto = {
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
  url?: string | null;
  type?: CredentialProviderIntegrationType;
  status?: string | null;
  lastOperationTimestamp?: Date | null;
};

const listCredentialProviderIntegrationDtoProperties: s.Shape<ListCredentialProviderIntegrationDto> = {
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  type: s.optional(s.lazy(() => credentialProviderIntegrationTypeSchema)),
  status: s.optionalNullable(s.string()),
  lastOperationTimestamp: s.optionalNullable(s.dateTime()),
};

export const listCredentialProviderIntegrationDtoInternalSchema: Schema<ListCredentialProviderIntegrationDto> =
  s.object<ListCredentialProviderIntegrationDto>(listCredentialProviderIntegrationDtoProperties);

export const listCredentialProviderIntegrationDtoSchema: Schema<ListCredentialProviderIntegrationDto> =
  s.lazySchema(() =>
    s.object<ListCredentialProviderIntegrationDto>({
      ...listCredentialProviderIntegrationDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    }),
  );
