import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  crowdStrikeAidrContentSecurityDtoInternalSchema,
  crowdStrikeAidrContentSecurityDtoSchema,
  type CrowdStrikeAidrContentSecurityDto,
} from "../crowd-strike-aidr-content-security-dto.js";
import {
  contentSecurityDtoInternalSchema,
  contentSecurityDtoSchema,
  type ContentSecurityDto,
} from "./content-security-dto.js";

/** Individual Content Security */
export type Entity = CrowdStrikeAidrContentSecurityDto | ContentSecurityDto;

export const entityInternalSchema: Schema<Entity> = s.of<Entity>(
  s.union([
    s.lazy(() => crowdStrikeAidrContentSecurityDtoInternalSchema),
    s.lazy(() => contentSecurityDtoInternalSchema),
  ]),
);

export const entitySchema: Schema<Entity> = s.lazySchema(() =>
  s.of<Entity>(
    s.union([s.lazy(() => crowdStrikeAidrContentSecurityDtoSchema), s.lazy(() => contentSecurityDtoSchema)]),
  ),
);
