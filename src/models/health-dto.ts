import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Aembit Health Status */
export type HealthDto = {
  /** Aembit Health Status */
  status?: string | null;
  /** Aembit Cloud Version */
  version?: string | null;
  /** Aembit Cloud Version Git SHA */
  gitSha?: string | null;
  /** Aembit Cloud Requested Hostname */
  host?: string | null;
  /** Aembit Cloud Authenticated User Email */
  user?: string | null;
  /** Aembit Cloud Authenticated User Full Name */
  userFullName?: string | null;
  /** Aembit Cloud Tenant ID */
  tenant?: string | null;
  /** Aembit Cloud Session Expiration */
  sessionExpiresAt?: string | null;
};

export const healthDtoSchema: Schema<HealthDto> = s.object<HealthDto>({
  status: s.optionalNullable(s.string()),
  version: s.optionalNullable(s.string()),
  gitSha: s.optionalNullable(s.string()),
  host: s.optionalNullable(s.string()),
  user: s.optionalNullable(s.string()),
  userFullName: s.optionalNullable(s.string()),
  tenant: s.optionalNullable(s.string()),
  sessionExpiresAt: s.optionalNullable(s.string()),
  _keysMap: {
    gitSha: "gitSHA",
  },
});
