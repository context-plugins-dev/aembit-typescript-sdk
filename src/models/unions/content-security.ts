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
export type ContentSecurity = ContentSecurityDto | CrowdStrikeAidrContentSecurityDto;

export const contentSecurityInternalSchema: Schema<ContentSecurity> = s.of<ContentSecurity>(
  s.union([
    s.lazy(() => contentSecurityDtoInternalSchema),
    s.lazy(() => crowdStrikeAidrContentSecurityDtoInternalSchema),
  ]),
);

export const contentSecuritySchema: Schema<ContentSecurity> = s.lazySchema(() =>
  s.of<ContentSecurity>(
    s.union([s.lazy(() => contentSecurityDtoSchema), s.lazy(() => crowdStrikeAidrContentSecurityDtoSchema)]),
  ),
);
