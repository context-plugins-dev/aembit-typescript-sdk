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
import {
  accessConditionV2DtoInternalSchema,
  accessConditionV2DtoSchema,
  type AccessConditionV2Dto,
} from "./access-condition-v2-dto.js";

export type ApiV2AccessConditionsResponse =
  | AccessConditionV2Dto
  | CrowdStrikeAccessConditionDto
  | WizAccessConditionDto
  | GeoIpAccessConditionDto
  | TimeAccessConditionDto;

export const apiV2AccessConditionsResponseInternalSchema: Schema<ApiV2AccessConditionsResponse> =
  s.of<ApiV2AccessConditionsResponse>(
    s.union([
      s.lazy(() => accessConditionV2DtoInternalSchema),
      s.lazy(() => crowdStrikeAccessConditionDtoInternalSchema),
      s.lazy(() => wizAccessConditionDtoInternalSchema),
      s.lazy(() => geoIpAccessConditionDtoInternalSchema),
      s.lazy(() => timeAccessConditionDtoInternalSchema),
    ]),
  );

export const apiV2AccessConditionsResponseSchema: Schema<ApiV2AccessConditionsResponse> = s.lazySchema(() =>
  s.of<ApiV2AccessConditionsResponse>(
    s.union([
      s.lazy(() => accessConditionV2DtoSchema),
      s.lazy(() => crowdStrikeAccessConditionDtoSchema),
      s.lazy(() => wizAccessConditionDtoSchema),
      s.lazy(() => geoIpAccessConditionDtoSchema),
      s.lazy(() => timeAccessConditionDtoSchema),
    ]),
  ),
);
