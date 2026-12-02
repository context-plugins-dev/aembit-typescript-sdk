import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderV2DTO, CPGitLabManagedAccountDTO. */
export type CpGitLabManagedAccountDto = {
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
  /** Comma separated list of GitLab Group Identifiers or Paths */
  groupIds?: string | null;
  /** Comma separated list of GitLab Project Identifiers or Paths */
  projectIds?: string | null;
  /** Access level code to use while assigning Managed Service Account to a group or a project */
  accessLevel: number;
  /** Lifetime (in seconds) of a Personal Access Token of the Managed Service Account */
  lifetimeInSeconds: number;
  /**
   * A space separated list of scopes to be specified when requesting a Personal Access Token of a
   * Managed Service Account
   */
  scope: string;
  /** GitLab user ID of the Managed Service Account. */
  userId?: number;
  /** GitLab username of the Managed Service Account. */
  username?: string | null;
  tokenSensitiveDataId?: string;
  tokenId?: string | null;
  /** Expiration timestamp of the Personal Access Token of the Managed Service Account. */
  tokenExpiration?: Date | null;
  /**
   * Timestamp of the latest operation performed with the Personal Access Token of the Managed
   * Service Account.
   */
  lastOperationTimestamp?: Date | null;
  /** Status of the Personal Access Token of the Managed Service Account. */
  status?: string | null;
  /**
   * Contains an error message related to the last unsuccessful operation using the Personal Access
   * Token of the Managed Service Account.
   */
  errorMessage?: string | null;
  /**
   * ID of the Credential Provider Integration with which this Managed GitLab Account Credential
   * Provider is associated
   */
  credentialProviderIntegrationExternalId?: string;
};

const cpGitLabManagedAccountDtoProperties: s.Shape<CpGitLabManagedAccountDto> = {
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
  groupIds: s.optionalNullable(s.string()),
  projectIds: s.optionalNullable(s.string()),
  accessLevel: s.int(),
  lifetimeInSeconds: s.int(),
  scope: s.string(),
  userId: s.optional(s.int()),
  username: s.optionalNullable(s.string()),
  tokenSensitiveDataId: s.optional(s.string()),
  tokenId: s.optionalNullable(s.string()),
  tokenExpiration: s.optionalNullable(s.dateTime()),
  lastOperationTimestamp: s.optionalNullable(s.dateTime()),
  status: s.optionalNullable(s.string()),
  errorMessage: s.optionalNullable(s.string()),
  credentialProviderIntegrationExternalId: s.optional(s.string()),
};

export const cpGitLabManagedAccountDtoInternalSchema: Schema<CpGitLabManagedAccountDto> =
  s.object<CpGitLabManagedAccountDto>(cpGitLabManagedAccountDtoProperties);

export const cpGitLabManagedAccountDtoSchema: Schema<CpGitLabManagedAccountDto> = s.lazySchema(() =>
  s.object<CpGitLabManagedAccountDto>({
    ...cpGitLabManagedAccountDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    scope: s.string().check(s.minLength(1)),
  }),
);
