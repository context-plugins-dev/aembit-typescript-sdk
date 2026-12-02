import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaGitlabDto = {
  namespacePath?: string | null;
  projectPath?: string | null;
  refPath?: string | null;
  subject?: string | null;
};

export const requestMetadaGitlabDtoSchema: Schema<RequestMetadaGitlabDto> = s.object<RequestMetadaGitlabDto>({
  namespacePath: s.optionalNullable(s.string()),
  projectPath: s.optionalNullable(s.string()),
  refPath: s.optionalNullable(s.string()),
  subject: s.optionalNullable(s.string()),
});
