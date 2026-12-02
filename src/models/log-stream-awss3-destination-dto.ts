import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of LogStreamDTO, LogStreamAWSS3DestinationDTO. */
export type LogStreamAwss3DestinationDto = {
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
  s3BucketRegion: string;
  s3BucketName: string;
  s3PathPrefix?: string | null;
};

const logStreamAwss3DestinationDtoProperties: s.Shape<LogStreamAwss3DestinationDto> = {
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
  s3BucketRegion: s.string(),
  s3BucketName: s.string(),
  s3PathPrefix: s.optionalNullable(s.string()),
};

export const logStreamAwss3DestinationDtoInternalSchema: Schema<LogStreamAwss3DestinationDto> =
  s.object<LogStreamAwss3DestinationDto>(logStreamAwss3DestinationDtoProperties);

export const logStreamAwss3DestinationDtoSchema: Schema<LogStreamAwss3DestinationDto> = s.lazySchema(() =>
  s.object<LogStreamAwss3DestinationDto>({
    ...logStreamAwss3DestinationDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    dataType: s.string().check(s.minLength(1)),
    s3BucketRegion: s.string().check(s.minLength(8), s.maxLength(30), s.pattern("^[a-z\\-\\d]+$")),
    s3BucketName: s
      .string()
      .check(s.minLength(3), s.maxLength(63), s.pattern("^[a-z\\d]+[a-z\\-\\.\\d]*[a-z\\d]+$")),
    s3PathPrefix: s.optionalNullable(
      s
        .string()
        .check(
          s.minLength(3),
          s.maxLength(800),
          s.pattern("^[^\\\\\\{\\}\\^\\%`\"'~#\\[\\]\\>\\<\\|\\\\\\x80-\\xff]*$"),
        ),
    ),
  }),
);
