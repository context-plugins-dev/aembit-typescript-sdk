import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaTerraformDto = {
  workspaceId?: string | null;
  organizationId?: string | null;
  projectId?: string | null;
};

export const requestMetadaTerraformDtoSchema: Schema<RequestMetadaTerraformDto> =
  s.object<RequestMetadaTerraformDto>({
    workspaceId: s.optionalNullable(s.string()),
    organizationId: s.optionalNullable(s.string()),
    projectId: s.optionalNullable(s.string()),
  });
