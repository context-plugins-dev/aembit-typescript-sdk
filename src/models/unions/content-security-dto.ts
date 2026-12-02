import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  crowdStrikeAidrContentSecurityDtoInternalSchema,
  crowdStrikeAidrContentSecurityDtoSchema,
  type CrowdStrikeAidrContentSecurityDto,
} from "../crowd-strike-aidr-content-security-dto.js";

/** Individual Content Security */
export type ContentSecurityDto = CrowdStrikeAidrContentSecurityDto & { type: "CrowdStrikeAIDR" };

export const contentSecurityDtoInternalSchema: Schema<ContentSecurityDto> =
  s.discriminatedUnion<ContentSecurityDto>("type", {
    CrowdStrikeAIDR: crowdStrikeAidrContentSecurityDtoInternalSchema,
  });

export const contentSecurityDtoSchema: Schema<ContentSecurityDto> = s.lazySchema(() =>
  s.discriminatedUnion<ContentSecurityDto>("type", {
    CrowdStrikeAIDR: crowdStrikeAidrContentSecurityDtoSchema,
  }),
);
