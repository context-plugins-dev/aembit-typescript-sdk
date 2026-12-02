import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaGithubDto = {
  repository?: string | null;
  subject?: string | null;
};

export const requestMetadaGithubDtoSchema: Schema<RequestMetadaGithubDto> = s.object<RequestMetadaGithubDto>({
  repository: s.optionalNullable(s.string()),
  subject: s.optionalNullable(s.string()),
});
