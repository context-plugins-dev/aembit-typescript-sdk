import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderIntegrationDTO, GitLabCredentialProviderIntegrationDTO. */
export type GitLabCredentialProviderIntegrationDto = {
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
  tokenExpiration?: Date | null;
  lastOperationTimestamp?: Date | null;
  status?: string | null;
  errorMessage?: string | null;
  url: string;
  userId?: string | null;
  topLevelGroupId?: string | null;
  personalAccessToken?: string | null;
};

const gitLabCredentialProviderIntegrationDtoProperties: s.Shape<GitLabCredentialProviderIntegrationDto> = {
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
  tokenExpiration: s.optionalNullable(s.dateTime()),
  lastOperationTimestamp: s.optionalNullable(s.dateTime()),
  status: s.optionalNullable(s.string()),
  errorMessage: s.optionalNullable(s.string()),
  url: s.string(),
  userId: s.optionalNullable(s.string()),
  topLevelGroupId: s.optionalNullable(s.string()),
  personalAccessToken: s.optionalNullable(s.string()),
};

export const gitLabCredentialProviderIntegrationDtoInternalSchema: Schema<GitLabCredentialProviderIntegrationDto> =
  s.object<GitLabCredentialProviderIntegrationDto>(gitLabCredentialProviderIntegrationDtoProperties);

export const gitLabCredentialProviderIntegrationDtoSchema: Schema<GitLabCredentialProviderIntegrationDto> =
  s.lazySchema(() =>
    s.object<GitLabCredentialProviderIntegrationDto>({
      ...gitLabCredentialProviderIntegrationDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      url: s
        .string()
        .check(s.minLength(1), s.pattern("^https://[a-zA-Z0-9\\-.]+\\.[a-zA-Z]{2,}(:\\d+)?(/\\S*)?$")),
    }),
  );
