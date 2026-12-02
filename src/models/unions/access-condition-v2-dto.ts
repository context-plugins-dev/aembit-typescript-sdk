import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  crowdStrikeAccessConditionDtoInternalSchema,
  crowdStrikeAccessConditionDtoSchema,
  type CrowdStrikeAccessConditionDto,
} from "../crowd-strike-access-condition-dto.js";
import {
  geoIpAccessConditionDtoInternalSchema,
  geoIpAccessConditionDtoSchema,
  type GeoIpAccessConditionDto,
} from "../geo-ip-access-condition-dto.js";
import {
  timeAccessConditionDtoInternalSchema,
  timeAccessConditionDtoSchema,
  type TimeAccessConditionDto,
} from "../time-access-condition-dto.js";
import {
  wizAccessConditionDtoInternalSchema,
  wizAccessConditionDtoSchema,
  type WizAccessConditionDto,
} from "../wiz-access-condition-dto.js";

export type AccessConditionV2Dto =
  | (CrowdStrikeAccessConditionDto & { integrationType: "CrowdStrike" })
  | (WizAccessConditionDto & { integrationType: "WizIntegrationApi" })
  | (GeoIpAccessConditionDto & { integrationType: "AembitGeoIPCondition" })
  | (TimeAccessConditionDto & { integrationType: "AembitTimeCondition" });

export const accessConditionV2DtoInternalSchema: Schema<AccessConditionV2Dto> =
  s.discriminatedUnion<AccessConditionV2Dto>("integrationType", {
    CrowdStrike: crowdStrikeAccessConditionDtoInternalSchema,
    WizIntegrationApi: wizAccessConditionDtoInternalSchema,
    AembitGeoIPCondition: geoIpAccessConditionDtoInternalSchema,
    AembitTimeCondition: timeAccessConditionDtoInternalSchema,
  });

export const accessConditionV2DtoSchema: Schema<AccessConditionV2Dto> = s.lazySchema(() =>
  s.discriminatedUnion<AccessConditionV2Dto>("integrationType", {
    CrowdStrike: crowdStrikeAccessConditionDtoSchema,
    WizIntegrationApi: wizAccessConditionDtoSchema,
    AembitGeoIPCondition: geoIpAccessConditionDtoSchema,
    AembitTimeCondition: timeAccessConditionDtoSchema,
  }),
);
