import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadataOidcDto = {
  sub?: string | null;
  aud?: string | null;
  iss?: string | null;
};

export const requestMetadataOidcDtoSchema: Schema<RequestMetadataOidcDto> = s.object<RequestMetadataOidcDto>({
  sub: s.optionalNullable(s.string()),
  aud: s.optionalNullable(s.string()),
  iss: s.optionalNullable(s.string()),
});
