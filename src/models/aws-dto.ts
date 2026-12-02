import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { awsEcsDtoSchema, type AwsEcsDto } from "./aws-ecs-dto.js";
import { lambdaDtoSchema, type LambdaDto } from "./lambda-dto.js";
import {
  stsGetCallerIdentityDtoSchema,
  type StsGetCallerIdentityDto,
} from "./sts-get-caller-identity-dto.js";

/** AWS-specific attestation data for Client Workload identification */
export type AwsDto = {
  /** Base64-encoded AWS instance identity document */
  instanceIdentityDocument?: string | null;
  /** Base64-encoded signature for AWS instance identity document verification */
  instanceIdentityDocumentSignature?: string | null;
  /** AWS Lambda function information for serverless workload attestation */
  lambda?: LambdaDto;
  /** AWS ECS container and task metadata for workload attestation */
  ecs?: AwsEcsDto;
  /** AWS STS GetCallerIdentity request data for identity verification */
  stsGetCallerIdentity?: StsGetCallerIdentityDto;
};

export const awsDtoSchema: Schema<AwsDto> = s.object<AwsDto>({
  instanceIdentityDocument: s.optionalNullable(s.string()),
  instanceIdentityDocumentSignature: s.optionalNullable(s.string()),
  lambda: s.optional(s.lazy(() => lambdaDtoSchema)),
  ecs: s.optional(s.lazy(() => awsEcsDtoSchema)),
  stsGetCallerIdentity: s.optional(s.lazy(() => stsGetCallerIdentityDtoSchema)),
});
