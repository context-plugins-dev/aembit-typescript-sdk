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
export type Entity = ContentSecurityDto | CrowdStrikeAidrContentSecurityDto;

export const entityInternalSchema: Schema<Entity> = s.of<Entity>(
  s.union([
    s.lazy(() => contentSecurityDtoInternalSchema),
    s.lazy(() => crowdStrikeAidrContentSecurityDtoInternalSchema),
  ]),
);

export const entitySchema: Schema<Entity> = s.lazySchema(() =>
  s.of<Entity>(
    s.union([s.lazy(() => contentSecurityDtoSchema), s.lazy(() => crowdStrikeAidrContentSecurityDtoSchema)]),
  ),
);
