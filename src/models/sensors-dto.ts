import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { crowdStrikeDtoSchema, type CrowdStrikeDto } from "./crowd-strike-dto.js";

/** Security sensor data for enhanced Client Workload attestation */
export type SensorsDto = {
  /** CrowdStrike agent information for endpoint security attestation */
  crowdStrike?: CrowdStrikeDto;
};

export const sensorsDtoSchema: Schema<SensorsDto> = s.object<SensorsDto>({
  crowdStrike: s.optional(s.lazy(() => crowdStrikeDtoSchema)),
});
