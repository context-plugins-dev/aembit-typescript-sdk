import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of ContentSecurityDTO, CrowdStrikeAIDRContentSecurityDTO. */
export type CrowdStrikeAidrContentSecurityDto = {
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
  /** Access Policies associated with this Content Security */
  accessPolicyCount?: number;
  /**
   * The encrypted API token or client secret used to authenticate with the CrowdStrike Falcon AIDR
   * (AI Detection and Response) service.
   */
  encryptedToken?: string | null;
  /** The base URL of the CrowdStrike Falcon AIDR service endpoint or API gateway. */
  baseUrl: string;
  /**
   * Indicates whether requests should be allowed (fail-open) or blocked (fail-closed) if the
   * CrowdStrike Falcon AIDR service is unreachable or encounters an error.
   */
  failOpen?: boolean;
  /**
   * The connection timeout in milliseconds for requests sent to the CrowdStrike Falcon AIDR
   * service.
   */
  timeoutMs?: number;
  /**
   * The maximum number of retry attempts for requests to the CrowdStrike Falcon AIDR service before
   * executing the fail-open or fail-closed policy.
   */
  maxRetries?: number;
};

const crowdStrikeAidrContentSecurityDtoProperties: s.Shape<CrowdStrikeAidrContentSecurityDto> = {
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
  accessPolicyCount: s.optional(s.int()),
  encryptedToken: s.optionalNullable(s.string()),
  baseUrl: s.string(),
  failOpen: s.optional(s.boolean()),
  timeoutMs: s.optional(s.int()),
  maxRetries: s.optional(s.int()),
};

export const crowdStrikeAidrContentSecurityDtoInternalSchema: Schema<CrowdStrikeAidrContentSecurityDto> =
  s.object<CrowdStrikeAidrContentSecurityDto>(crowdStrikeAidrContentSecurityDtoProperties);

export const crowdStrikeAidrContentSecurityDtoSchema: Schema<CrowdStrikeAidrContentSecurityDto> =
  s.lazySchema(() =>
    s.object<CrowdStrikeAidrContentSecurityDto>({
      ...crowdStrikeAidrContentSecurityDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      baseUrl: s.string().check(s.minLength(1)),
      timeoutMs: s.optional(s.int().check(s.gte(5000), s.lte(600000))),
      maxRetries: s.optional(s.int().check(s.gte(0), s.lte(10))),
    }),
  );
