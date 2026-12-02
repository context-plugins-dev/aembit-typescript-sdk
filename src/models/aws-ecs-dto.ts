import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** AWS ECS container and task metadata for workload attestation */
export type AwsEcsDto = {
  /** JSON string containing AWS ECS container metadata */
  containerMetadata?: string | null;
  /** JSON string containing AWS ECS task metadata */
  taskMetadata?: string | null;
};

export const awsEcsDtoSchema: Schema<AwsEcsDto> = s.object<AwsEcsDto>({
  containerMetadata: s.optionalNullable(s.string()),
  taskMetadata: s.optionalNullable(s.string()),
});
