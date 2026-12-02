import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { logStreamInternalSchema, logStreamSchema, type LogStream } from "./unions/log-stream.js";

/** Page of Log Streams */
export type LogStreamListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Log Streams */
  recordsTotal?: number;
  /** Page of Log Streams */
  logStreams?: LogStream[] | null;
};

const logStreamListDtoProperties: s.Shape<LogStreamListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  logStreams: s.optionalNullable(s.array(s.lazy(() => logStreamInternalSchema))),
};

export const logStreamListDtoInternalSchema: Schema<LogStreamListDto> =
  s.object<LogStreamListDto>(logStreamListDtoProperties);

export const logStreamListDtoSchema: Schema<LogStreamListDto> = s.lazySchema(() =>
  s.object<LogStreamListDto>({
    ...logStreamListDtoProperties,
    logStreams: s.optionalNullable(s.array(s.lazy(() => logStreamSchema))),
  }),
);
