import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaGcpDto = {
  serviceAccount?: string | null;
};

export const requestMetadaGcpDtoSchema: Schema<RequestMetadaGcpDto> = s.object<RequestMetadaGcpDto>({
  serviceAccount: s.optionalNullable(s.string()),
});
