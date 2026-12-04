import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * Filter values to be used if your access policy is configured with multiple credential providers
 */
export type ConnectionMetadataCredentialsRequest = {
  /** The Snowflake username to filter on */
  accountName?: string | null;
  /** The AWS access key ID to filter on */
  accessKeyId?: string | null;
  /** The Header Name to filter on */
  headerName?: string | null;
  /** The Header Value to filter on */
  headerValue?: string | null;
  /** The HTTP Body Field Path to filter on */
  httpBodyFieldPath?: string | null;
  /** The HTTP Body Field Value to filter on */
  httpBodyFieldValue?: string | null;
};

export const connectionMetadataCredentialsRequestSchema: Schema<ConnectionMetadataCredentialsRequest> =
  s.object<ConnectionMetadataCredentialsRequest>({
    accountName: s.optionalNullable(s.string()),
    accessKeyId: s.optionalNullable(s.string()),
    headerName: s.optionalNullable(s.string()),
    headerValue: s.optionalNullable(s.string()),
    httpBodyFieldPath: s.optionalNullable(s.string()),
    httpBodyFieldValue: s.optionalNullable(s.string()),
  });
