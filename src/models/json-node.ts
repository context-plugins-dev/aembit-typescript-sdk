import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { jsonNodeOptionsSchema, type JsonNodeOptions } from "./json-node-options.js";

export type JsonNode = {
  options?: JsonNodeOptions;
  parent?: JsonNode;
  root?: JsonNode;
};

export const jsonNodeSchema: Schema<JsonNode> = s.object<JsonNode>({
  options: s.optional(s.lazy(() => jsonNodeOptionsSchema)),
  parent: s.optional(s.lazy(() => jsonNodeSchema)),
  root: s.optional(s.lazy(() => jsonNodeSchema)),
});
