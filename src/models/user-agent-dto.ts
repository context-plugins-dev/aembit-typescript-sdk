import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** DTO for the HTTP User Agent of an individual Aembit Audit Log */
export type UserAgentDto = {
  /** The browser as determined from the HTTP User Agent */
  browser?: string | null;
  /** The operating system as determined from the HTTP User Agent */
  operatingSystem?: string | null;
  /** The raw HTTP User Agent */
  raw?: string | null;
};

export const userAgentDtoSchema: Schema<UserAgentDto> = s.object<UserAgentDto>({
  browser: s.optionalNullable(s.string()),
  operatingSystem: s.optionalNullable(s.string()),
  raw: s.optionalNullable(s.string()),
});
