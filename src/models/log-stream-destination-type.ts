import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LogStreamDestinationType = {
  AwsS3Bucket: "AwsS3Bucket",
  GcsBucket: "GcsBucket",
  SplunkHttpEventCollector: "SplunkHttpEventCollector",
  CrowdstrikeHttpEventCollector: "CrowdstrikeHttpEventCollector",
} as const;
export type LogStreamDestinationType =
  | (typeof LogStreamDestinationType)[keyof typeof LogStreamDestinationType]
  | (string & {});

export const logStreamDestinationTypeSchema: EnumSchema<LogStreamDestinationType> =
  s.enumOf<LogStreamDestinationType>(LogStreamDestinationType);
