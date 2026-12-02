import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaOAuthDto = {
  redirectUri?: string | null;
};

export const requestMetadaOAuthDtoSchema: Schema<RequestMetadaOAuthDto> = s.object<RequestMetadaOAuthDto>({
  redirectUri: s.optionalNullable(s.string()),
});
