import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  logStreamAwss3DestinationDtoInternalSchema,
  logStreamAwss3DestinationDtoSchema,
  type LogStreamAwss3DestinationDto,
} from "../log-stream-awss3-destination-dto.js";
import {
  logStreamCrowdstrikeDestinationDtoInternalSchema,
  logStreamCrowdstrikeDestinationDtoSchema,
  type LogStreamCrowdstrikeDestinationDto,
} from "../log-stream-crowdstrike-destination-dto.js";
import {
  logStreamGcsBucketDestinationDtoInternalSchema,
  logStreamGcsBucketDestinationDtoSchema,
  type LogStreamGcsBucketDestinationDto,
} from "../log-stream-gcs-bucket-destination-dto.js";
import {
  logStreamSplunkDestinationDtoInternalSchema,
  logStreamSplunkDestinationDtoSchema,
  type LogStreamSplunkDestinationDto,
} from "../log-stream-splunk-destination-dto.js";

/** Individual Log Stream */
export type ApiV1LogStreamsResponse =
  | LogStreamCrowdstrikeDestinationDto
  | LogStreamSplunkDestinationDto
  | LogStreamAwss3DestinationDto
  | LogStreamGcsBucketDestinationDto;

export const apiV1LogStreamsResponseInternalSchema: Schema<ApiV1LogStreamsResponse> =
  s.of<ApiV1LogStreamsResponse>(
    s.union([
      s.lazy(() => logStreamCrowdstrikeDestinationDtoInternalSchema),
      s.lazy(() => logStreamSplunkDestinationDtoInternalSchema),
      s.lazy(() => logStreamAwss3DestinationDtoInternalSchema),
      s.lazy(() => logStreamGcsBucketDestinationDtoInternalSchema),
    ]),
  );

export const apiV1LogStreamsResponseSchema: Schema<ApiV1LogStreamsResponse> = s.lazySchema(() =>
  s.of<ApiV1LogStreamsResponse>(
    s.union([
      s.lazy(() => logStreamCrowdstrikeDestinationDtoSchema),
      s.lazy(() => logStreamSplunkDestinationDtoSchema),
      s.lazy(() => logStreamAwss3DestinationDtoSchema),
      s.lazy(() => logStreamGcsBucketDestinationDtoSchema),
    ]),
  ),
);
