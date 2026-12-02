import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type JwtClaimDto = {
  key?: string | null;
  value?: string | null;
  valueType?: string | null;
};

export const jwtClaimDtoSchema: Schema<JwtClaimDto> = s.object<JwtClaimDto>({
  key: s.optionalNullable(s.string()),
  value: s.optionalNullable(s.string()),
  valueType: s.optionalNullable(s.string()),
});
