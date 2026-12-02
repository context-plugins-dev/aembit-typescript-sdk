import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { requestMetadaEcsDtoSchema, type RequestMetadaEcsDto } from "./request-metada-ecs-dto.js";
import { requestMetadaLambdaDtoSchema, type RequestMetadaLambdaDto } from "./request-metada-lambda-dto.js";

export type RequestMetadaAwsDto = {
  accountId?: string | null;
  instanceId?: string | null;
  region?: string | null;
  ecs?: RequestMetadaEcsDto;
  lambda?: RequestMetadaLambdaDto;
};

export const requestMetadaAwsDtoSchema: Schema<RequestMetadaAwsDto> = s.object<RequestMetadaAwsDto>({
  accountId: s.optionalNullable(s.string()),
  instanceId: s.optionalNullable(s.string()),
  region: s.optionalNullable(s.string()),
  ecs: s.optional(s.lazy(() => requestMetadaEcsDtoSchema)),
  lambda: s.optional(s.lazy(() => requestMetadaLambdaDtoSchema)),
});
