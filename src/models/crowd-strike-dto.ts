import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** CrowdStrike agent information for endpoint security attestation */
export type CrowdStrikeDto = {
  /** Unique identifier for the CrowdStrike agent */
  agentId?: string | null;
};

export const crowdStrikeDtoSchema: Schema<CrowdStrikeDto> = s.object<CrowdStrikeDto>({
  agentId: s.optionalNullable(s.string()),
});
