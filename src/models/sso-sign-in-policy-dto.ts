import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type SsoSignInPolicyDto = {
  ssoRequired?: boolean;
};

export const ssoSignInPolicyDtoSchema: Schema<SsoSignInPolicyDto> = s.object<SsoSignInPolicyDto>({
  ssoRequired: s.optional(s.boolean()),
});
