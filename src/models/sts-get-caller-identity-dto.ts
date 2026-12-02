import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** AWS STS GetCallerIdentity request data for identity verification */
export type StsGetCallerIdentityDto = {
  /** HTTP headers for AWS STS GetCallerIdentity request */
  headers?: Record<string, string | null> | null;
  /** AWS region for STS GetCallerIdentity request */
  region?: string | null;
};

export const stsGetCallerIdentityDtoSchema: Schema<StsGetCallerIdentityDto> =
  s.object<StsGetCallerIdentityDto>({
    headers: s.optionalNullable(s.record(s.string(), s.nullable(s.string()))),
    region: s.optionalNullable(s.string()),
  });
