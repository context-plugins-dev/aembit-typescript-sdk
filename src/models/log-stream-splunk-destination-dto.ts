import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of LogStreamDTO, LogStreamSplunkDestinationDTO. */
export type LogStreamSplunkDestinationDto = {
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
  hecHostPort: string;
  authenticationToken: string;
  hecSourceName: string;
  tls?: boolean;
  tlsVerification?: string | null;
};

const logStreamSplunkDestinationDtoProperties: s.Shape<LogStreamSplunkDestinationDto> = {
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
  hecHostPort: s.string(),
  authenticationToken: s.string(),
  hecSourceName: s.string(),
  tls: s.optional(s.boolean()),
  tlsVerification: s.optionalNullable(s.string()),
};

export const logStreamSplunkDestinationDtoInternalSchema: Schema<LogStreamSplunkDestinationDto> =
  s.object<LogStreamSplunkDestinationDto>(logStreamSplunkDestinationDtoProperties);

export const logStreamSplunkDestinationDtoSchema: Schema<LogStreamSplunkDestinationDto> = s.lazySchema(() =>
  s.object<LogStreamSplunkDestinationDto>({
    ...logStreamSplunkDestinationDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    dataType: s.string().check(s.minLength(1)),
    hecHostPort: s.string().check(s.minLength(1), s.pattern("^[a-zA-Z0-9\\-\\.]+:[0-9]{1,5}$")),
    authenticationToken: s
      .string()
      .check(
        s.minLength(1),
        s.pattern("^[a-fA-F0-9]{8}\\-[a-fA-F0-9]{4}\\-[a-fA-F0-9]{4}\\-[a-fA-F0-9]{4}\\-[a-fA-F0-9]{12}$"),
      ),
    hecSourceName: s.string().check(s.minLength(1)),
  }),
);
