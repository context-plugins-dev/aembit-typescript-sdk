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
export type ApiV1ContentSecurityResponse = CrowdStrikeAidrContentSecurityDto | ContentSecurityDto;

export const apiV1ContentSecurityResponseInternalSchema: Schema<ApiV1ContentSecurityResponse> =
  s.of<ApiV1ContentSecurityResponse>(
    s.union([
      s.lazy(() => crowdStrikeAidrContentSecurityDtoInternalSchema),
      s.lazy(() => contentSecurityDtoInternalSchema),
    ]),
  );

export const apiV1ContentSecurityResponseSchema: Schema<ApiV1ContentSecurityResponse> = s.lazySchema(() =>
  s.of<ApiV1ContentSecurityResponse>(
    s.union([s.lazy(() => crowdStrikeAidrContentSecurityDtoSchema), s.lazy(() => contentSecurityDtoSchema)]),
  ),
);
