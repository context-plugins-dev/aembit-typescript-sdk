import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** HTTP User Agent of the remote client */
export type UserAgentDtoAuditClientDto = {
  /** The browser as determined from the HTTP User Agent */
  browser?: string | null;
  /** The operating system as determined from the HTTP User Agent */
  operatingSystem?: string | null;
  /** The raw HTTP User Agent */
  raw?: string | null;
};

export const userAgentDtoAuditClientDtoSchema: Schema<UserAgentDtoAuditClientDto> =
  s.object<UserAgentDtoAuditClientDto>({
    browser: s.optionalNullable(s.string()),
    operatingSystem: s.optionalNullable(s.string()),
    raw: s.optionalNullable(s.string()),
  });
