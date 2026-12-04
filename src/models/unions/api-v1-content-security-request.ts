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
export type ApiV1ContentSecurityRequest = CrowdStrikeAidrContentSecurityDto | ContentSecurityDto;

export const apiV1ContentSecurityRequestInternalSchema: Schema<ApiV1ContentSecurityRequest> =
  s.of<ApiV1ContentSecurityRequest>(
    s.union([
      s.lazy(() => crowdStrikeAidrContentSecurityDtoInternalSchema),
      s.lazy(() => contentSecurityDtoInternalSchema),
    ]),
  );

export const apiV1ContentSecurityRequestSchema: Schema<ApiV1ContentSecurityRequest> = s.lazySchema(() =>
  s.of<ApiV1ContentSecurityRequest>(
    s.union([s.lazy(() => crowdStrikeAidrContentSecurityDtoSchema), s.lazy(() => contentSecurityDtoSchema)]),
  ),
);
