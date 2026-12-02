import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** AWS Lambda function information for serverless workload attestation */
export type LambdaDto = {
  /** AWS Lambda function ARN */
  arn?: string | null;
};

export const lambdaDtoSchema: Schema<LambdaDto> = s.object<LambdaDto>({
  arn: s.optionalNullable(s.string()),
});
