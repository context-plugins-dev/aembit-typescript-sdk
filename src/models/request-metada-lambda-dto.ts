import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaLambdaDto = {
  arn?: string | null;
};

export const requestMetadaLambdaDtoSchema: Schema<RequestMetadaLambdaDto> = s.object<RequestMetadaLambdaDto>({
  arn: s.optionalNullable(s.string()),
});
