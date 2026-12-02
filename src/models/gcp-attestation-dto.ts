import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** GCP-specific attestation data for Client Workload identification */
export type GcpAttestationDto = {
  /** Identity token for workload attestation */
  identityToken?: string | null;
  /** Base64-encoded GCP instance identity document */
  instanceDocument?: string | null;
};

export const gcpAttestationDtoSchema: Schema<GcpAttestationDto> = s.object<GcpAttestationDto>({
  identityToken: s.optionalNullable(s.string()),
  instanceDocument: s.optionalNullable(s.string()),
});
