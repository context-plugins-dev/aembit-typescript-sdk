import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaHostDto = {
  hostname?: string | null;
};

export const requestMetadaHostDtoSchema: Schema<RequestMetadaHostDto> = s.object<RequestMetadaHostDto>({
  hostname: s.optionalNullable(s.string()),
});
