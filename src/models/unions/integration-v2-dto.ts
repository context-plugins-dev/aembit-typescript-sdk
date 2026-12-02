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

/** Integration details for 3rd party data used by Access Conditions */
export type IntegrationV2Dto =
  | (WizIntegrationDto & { integrationType: "WizIntegrationApi" })
  | (CrowdStrikeIntegrationDto & { integrationType: "CrowdStrike" });

export const integrationV2DtoInternalSchema: Schema<IntegrationV2Dto> =
  s.discriminatedUnion<IntegrationV2Dto>("integrationType", {
    WizIntegrationApi: wizIntegrationDtoInternalSchema,
    CrowdStrike: crowdStrikeIntegrationDtoInternalSchema,
  });

export const integrationV2DtoSchema: Schema<IntegrationV2Dto> = s.lazySchema(() =>
  s.discriminatedUnion<IntegrationV2Dto>("integrationType", {
    WizIntegrationApi: wizIntegrationDtoSchema,
    CrowdStrike: crowdStrikeIntegrationDtoSchema,
  }),
);
