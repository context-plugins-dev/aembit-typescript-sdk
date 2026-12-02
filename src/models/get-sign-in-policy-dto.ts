import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type GetSignInPolicyDto = {
  ssoRequired?: boolean;
  mfaRequired?: boolean;
};

export const getSignInPolicyDtoSchema: Schema<GetSignInPolicyDto> = s.object<GetSignInPolicyDto>({
  ssoRequired: s.optional(s.boolean()),
  mfaRequired: s.optional(s.boolean()),
});
