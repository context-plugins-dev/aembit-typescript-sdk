import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaAzureDto = {
  vmId?: string | null;
  subscriptionId?: string | null;
};

export const requestMetadaAzureDtoSchema: Schema<RequestMetadaAzureDto> = s.object<RequestMetadaAzureDto>({
  vmId: s.optionalNullable(s.string()),
  subscriptionId: s.optionalNullable(s.string()),
});
