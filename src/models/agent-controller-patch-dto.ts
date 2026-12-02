import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Patch Request DTO for individual Agent Controller */
export type AgentControllerPatchDto = {
  version?: string | null;
  /** New Status for the identified Agent Controller */
  isActive?: boolean | null;
  /** New Trust Provider to use for the identified Agent Controller */
  trustProviderId?: string | null;
};

export const agentControllerPatchDtoSchema: Schema<AgentControllerPatchDto> =
  s.object<AgentControllerPatchDto>({
    version: s.optionalNullable(s.string()),
    isActive: s.optionalNullable(s.boolean()),
    trustProviderId: s.optionalNullable(s.string()),
  });
