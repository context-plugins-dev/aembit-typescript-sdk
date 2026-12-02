import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type JsonNodeOptions = {
  propertyNameCaseInsensitive?: boolean;
};

export const jsonNodeOptionsSchema: Schema<JsonNodeOptions> = s.object<JsonNodeOptions>({
  propertyNameCaseInsensitive: s.optional(s.boolean()),
});
