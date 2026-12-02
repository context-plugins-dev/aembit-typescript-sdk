import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaEcsDto = {
  taskFamily?: string | null;
  serviceName?: string | null;
};

export const requestMetadaEcsDtoSchema: Schema<RequestMetadaEcsDto> = s.object<RequestMetadaEcsDto>({
  taskFamily: s.optionalNullable(s.string()),
  serviceName: s.optionalNullable(s.string()),
});
