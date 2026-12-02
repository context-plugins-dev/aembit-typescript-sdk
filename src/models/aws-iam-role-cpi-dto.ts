import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of CredentialProviderIntegrationDTO, AwsIamRoleCpiDTO. */
export type AwsIamRoleCpiDto = {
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
  /** ARN of the AWS IAM Role to assume for access */
  roleArn: string;
  /** Lifetime of the access credentials in seconds, default is 3600 seconds (1 hour) */
  lifetimeInSeconds?: number;
  /**
   * Indicates whether to fetch and populate the ARNs of secrets on AWS Secrets Manager Value
   * Credential Provider UI
   */
  fetchSecretArns?: boolean;
};

const awsIamRoleCpiDtoProperties: s.Shape<AwsIamRoleCpiDto> = {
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
  roleArn: s.string(),
  lifetimeInSeconds: s.optional(s.int()),
  fetchSecretArns: s.optional(s.boolean()),
};

export const awsIamRoleCpiDtoInternalSchema: Schema<AwsIamRoleCpiDto> =
  s.object<AwsIamRoleCpiDto>(awsIamRoleCpiDtoProperties);

export const awsIamRoleCpiDtoSchema: Schema<AwsIamRoleCpiDto> = s.lazySchema(() =>
  s.object<AwsIamRoleCpiDto>({
    ...awsIamRoleCpiDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    roleArn: s.string().check(s.minLength(1), s.pattern("^arn:aws:iam::\\d{12}:role/[\\w+=,.@/-]+$")),
    lifetimeInSeconds: s.optional(s.int().check(s.gte(900), s.lte(43200))),
  }),
);
