import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type GuidStringKeyValuePairDto = {
  key?: string;
  value?: string | null;
};

export const guidStringKeyValuePairDtoSchema: Schema<GuidStringKeyValuePairDto> =
  s.object<GuidStringKeyValuePairDto>({
    key: s.optional(s.string()),
    value: s.optionalNullable(s.string()),
  });
