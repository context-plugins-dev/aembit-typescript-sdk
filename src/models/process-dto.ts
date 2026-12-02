import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Process information for Client Workload identification */
export type ProcessDto = {
  /** Process name */
  name?: string | null;
  /** Process identifier (PID) */
  pid?: number;
  /** User identifier running the process */
  userId?: number;
  /** Username running the process */
  userName?: string | null;
  /** Executable file path of the process */
  exePath?: string | null;
  /** Command line running the process */
  commandLine?: string | null;
  /** Executable hash of the process */
  exeHash?: string | null;
};

export const processDtoSchema: Schema<ProcessDto> = s.object<ProcessDto>({
  name: s.optionalNullable(s.string()),
  pid: s.optional(s.int()),
  userId: s.optional(s.int()),
  userName: s.optionalNullable(s.string()),
  exePath: s.optionalNullable(s.string()),
  commandLine: s.optionalNullable(s.string()),
  exeHash: s.optionalNullable(s.string()),
});
