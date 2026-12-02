import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  crowdStrikeIntegrationDtoInternalSchema,
  crowdStrikeIntegrationDtoSchema,
  type CrowdStrikeIntegrationDto,
} from "../crowd-strike-integration-dto.js";
import {
  wizIntegrationDtoInternalSchema,
  wizIntegrationDtoSchema,
  type WizIntegrationDto,
} from "../wiz-integration-dto.js";
import {
  integrationV2DtoInternalSchema,
  integrationV2DtoSchema,
  type IntegrationV2Dto,
} from "./integration-v2-dto.js";

/** Integration Entity used by this Access Condition */
export type Integration = IntegrationV2Dto | CrowdStrikeIntegrationDto | WizIntegrationDto;

export const integrationInternalSchema: Schema<Integration> = s.of<Integration>(
  s.union([
    s.lazy(() => integrationV2DtoInternalSchema),
    s.lazy(() => crowdStrikeIntegrationDtoInternalSchema),
    s.lazy(() => wizIntegrationDtoInternalSchema),
  ]),
);

export const integrationSchema: Schema<Integration> = s.lazySchema(() =>
  s.of<Integration>(
    s.union([
      s.lazy(() => integrationV2DtoSchema),
      s.lazy(() => crowdStrikeIntegrationDtoSchema),
      s.lazy(() => wizIntegrationDtoSchema),
    ]),
  ),
);
