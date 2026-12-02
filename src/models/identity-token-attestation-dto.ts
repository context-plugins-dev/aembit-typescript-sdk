import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** JWT-based identity token attestation for CI/CD platforms */
export type IdentityTokenAttestationDto = {
  /** Identity token for workload attestation */
  identityToken?: string | null;
};

export const identityTokenAttestationDtoSchema: Schema<IdentityTokenAttestationDto> =
  s.object<IdentityTokenAttestationDto>({
    identityToken: s.optionalNullable(s.string()),
  });
