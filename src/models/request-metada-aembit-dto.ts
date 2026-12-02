import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaAembitDto = {
  clientId?: string | null;
};

export const requestMetadaAembitDtoSchema: Schema<RequestMetadaAembitDto> = s.object<RequestMetadaAembitDto>({
  clientId: s.optionalNullable(s.string()),
});
