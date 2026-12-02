import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaProcessDto = {
  name?: string | null;
  userName?: string | null;
  exePath?: string | null;
  commandLine?: string | null;
};

export const requestMetadaProcessDtoSchema: Schema<RequestMetadaProcessDto> =
  s.object<RequestMetadaProcessDto>({
    name: s.optionalNullable(s.string()),
    userName: s.optionalNullable(s.string()),
    exePath: s.optionalNullable(s.string()),
    commandLine: s.optionalNullable(s.string()),
  });
