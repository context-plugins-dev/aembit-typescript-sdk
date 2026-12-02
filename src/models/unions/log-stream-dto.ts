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
export type LogStreamDto =
  | (LogStreamCrowdstrikeDestinationDto & { type: "CrowdstrikeHttpEventCollector" })
  | (LogStreamAwss3DestinationDto & { type: "AwsS3Bucket" })
  | (LogStreamSplunkDestinationDto & { type: "SplunkHttpEventCollector" })
  | (LogStreamGcsBucketDestinationDto & { type: "GcsBucket" });

export const logStreamDtoInternalSchema: Schema<LogStreamDto> = s.discriminatedUnion<LogStreamDto>("type", {
  CrowdstrikeHttpEventCollector: logStreamCrowdstrikeDestinationDtoInternalSchema,
  AwsS3Bucket: logStreamAwss3DestinationDtoInternalSchema,
  SplunkHttpEventCollector: logStreamSplunkDestinationDtoInternalSchema,
  GcsBucket: logStreamGcsBucketDestinationDtoInternalSchema,
});

export const logStreamDtoSchema: Schema<LogStreamDto> = s.lazySchema(() =>
  s.discriminatedUnion<LogStreamDto>("type", {
    CrowdstrikeHttpEventCollector: logStreamCrowdstrikeDestinationDtoSchema,
    AwsS3Bucket: logStreamAwss3DestinationDtoSchema,
    SplunkHttpEventCollector: logStreamSplunkDestinationDtoSchema,
    GcsBucket: logStreamGcsBucketDestinationDtoSchema,
  }),
);
