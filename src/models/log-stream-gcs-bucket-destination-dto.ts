import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of LogStreamDTO, LogStreamGCSBucketDestinationDTO. */
export type LogStreamGcsBucketDestinationDto = {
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
  id?: number;
  /** Log Stream Data Type (e.g. AuditLogs, etc.) */
  dataType: string;
  /** Log Stream In Progress Transaction Count */
  inProgTransactionCount?: number;
  /** Log Stream Completed Transaction Count */
  completedTransactionCount?: number;
  /** Log Stream Errored Transaction Count */
  erroredTransactionCount?: number;
  gcsBucketName?: string | null;
  gcsPathPrefix?: string | null;
  audience?: string | null;
  serviceAccountEmail?: string | null;
  tokenLifetime?: number;
};

const logStreamGcsBucketDestinationDtoProperties: s.Shape<LogStreamGcsBucketDestinationDto> = {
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
  id: s.optional(s.int()),
  dataType: s.string(),
  inProgTransactionCount: s.optional(s.int()),
  completedTransactionCount: s.optional(s.int()),
  erroredTransactionCount: s.optional(s.int()),
  gcsBucketName: s.optionalNullable(s.string()),
  gcsPathPrefix: s.optionalNullable(s.string()),
  audience: s.optionalNullable(s.string()),
  serviceAccountEmail: s.optionalNullable(s.string()),
  tokenLifetime: s.optional(s.int()),
};

export const logStreamGcsBucketDestinationDtoInternalSchema: Schema<LogStreamGcsBucketDestinationDto> =
  s.object<LogStreamGcsBucketDestinationDto>(logStreamGcsBucketDestinationDtoProperties);

export const logStreamGcsBucketDestinationDtoSchema: Schema<LogStreamGcsBucketDestinationDto> = s.lazySchema(
  () =>
    s.object<LogStreamGcsBucketDestinationDto>({
      ...logStreamGcsBucketDestinationDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      dataType: s.string().check(s.minLength(1)),
      gcsBucketName: s.optionalNullable(
        s.string().check(s.pattern("(^[a-z\\-_\\d]{3,63}$)|(^(?=.*\\.)[a-z\\-\\._\\d]{3,222}$)")),
      ),
      gcsPathPrefix: s.optionalNullable(
        s.string().check(s.minLength(0), s.maxLength(256), s.pattern('^[^\\#\\[\\]\\*\\?\\:\\"\\<\\>\\|]*$')),
      ),
      audience: s.optionalNullable(s.string().check(s.minLength(0), s.maxLength(256))),
      serviceAccountEmail: s.optionalNullable(s.string().check(s.minLength(0), s.maxLength(90))),
      tokenLifetime: s.optional(s.int().check(s.gte(15), s.lte(3600))),
    }),
);
