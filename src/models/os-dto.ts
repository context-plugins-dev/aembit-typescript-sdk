import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { environmentDtoSchema, type EnvironmentDto } from "./environment-dto.js";

/** Operating system environment information for Client Workload attestation */
export type OsDto = {
  /** Environment variables available to the Client Workload */
  environment?: EnvironmentDto;
};

export const osDtoSchema: Schema<OsDto> = s.object<OsDto>({
  environment: s.optional(s.lazy(() => environmentDtoSchema)),
});
