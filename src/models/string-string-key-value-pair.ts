import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type StringStringKeyValuePair = {
  key?: string | null;
  value?: string | null;
};

export const stringStringKeyValuePairSchema: Schema<StringStringKeyValuePair> =
  s.object<StringStringKeyValuePair>({
    key: s.optionalNullable(s.string()),
    value: s.optionalNullable(s.string()),
  });
