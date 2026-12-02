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

/** Integration details for 3rd party data used by Access Conditions */
export type ApiV2IntegrationsResponse = IntegrationV2Dto | CrowdStrikeIntegrationDto | WizIntegrationDto;

export const apiV2IntegrationsResponseInternalSchema: Schema<ApiV2IntegrationsResponse> =
  s.of<ApiV2IntegrationsResponse>(
    s.union([
      s.lazy(() => integrationV2DtoInternalSchema),
      s.lazy(() => crowdStrikeIntegrationDtoInternalSchema),
      s.lazy(() => wizIntegrationDtoInternalSchema),
    ]),
  );

export const apiV2IntegrationsResponseSchema: Schema<ApiV2IntegrationsResponse> = s.lazySchema(() =>
  s.of<ApiV2IntegrationsResponse>(
    s.union([
      s.lazy(() => integrationV2DtoSchema),
      s.lazy(() => crowdStrikeIntegrationDtoSchema),
      s.lazy(() => wizIntegrationDtoSchema),
    ]),
  ),
);
