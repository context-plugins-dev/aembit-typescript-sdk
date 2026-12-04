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
export type ContentSecurity = CrowdStrikeAidrContentSecurityDto | ContentSecurityDto;

export const contentSecurityInternalSchema: Schema<ContentSecurity> = s.of<ContentSecurity>(
  s.union([
    s.lazy(() => crowdStrikeAidrContentSecurityDtoInternalSchema),
    s.lazy(() => contentSecurityDtoInternalSchema),
  ]),
);

export const contentSecuritySchema: Schema<ContentSecurity> = s.lazySchema(() =>
  s.of<ContentSecurity>(
    s.union([s.lazy(() => crowdStrikeAidrContentSecurityDtoSchema), s.lazy(() => contentSecurityDtoSchema)]),
  ),
);
