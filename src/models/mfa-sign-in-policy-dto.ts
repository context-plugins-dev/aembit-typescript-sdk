import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type MfaSignInPolicyDto = {
  mfaRequired?: boolean;
};

export const mfaSignInPolicyDtoSchema: Schema<MfaSignInPolicyDto> = s.object<MfaSignInPolicyDto>({
  mfaRequired: s.optional(s.boolean()),
});
