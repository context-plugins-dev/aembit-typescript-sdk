import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CpTypeOAuth2CustomParameters = {
  key?: string | null;
  value?: string | null;
  valueType?: string | null;
};

export const cpTypeOAuth2CustomParametersSchema: Schema<CpTypeOAuth2CustomParameters> =
  s.object<CpTypeOAuth2CustomParameters>({
    key: s.optionalNullable(s.string()),
    value: s.optionalNullable(s.string()),
    valueType: s.optionalNullable(s.string()),
  });
