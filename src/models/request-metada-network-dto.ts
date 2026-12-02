import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaNetworkDto = {
  sourceIp?: string | null;
};

export const requestMetadaNetworkDtoSchema: Schema<RequestMetadaNetworkDto> =
  s.object<RequestMetadaNetworkDto>({
    sourceIp: s.optionalNullable(s.string()),
    _keysMap: {
      sourceIp: "sourceIP",
    },
  });
