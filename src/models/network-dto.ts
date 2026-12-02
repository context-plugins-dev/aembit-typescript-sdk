import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type NetworkDto = {
  sourceIp: string;
  sourcePort: number;
  transportProtocol: string;
  proxyPort: number;
  targetHost?: string | null;
  targetPort?: number;
};

const networkDtoProperties: s.Shape<NetworkDto> = {
  sourceIp: s.string(),
  sourcePort: s.int(),
  transportProtocol: s.string(),
  proxyPort: s.int(),
  targetHost: s.optionalNullable(s.string()),
  targetPort: s.optional(s.int()),
  _keysMap: {
    sourceIp: "sourceIP",
  },
};

export const networkDtoInternalSchema: Schema<NetworkDto> = s.object<NetworkDto>(networkDtoProperties);

export const networkDtoSchema: Schema<NetworkDto> = s.lazySchema(() =>
  s.object<NetworkDto>({
    ...networkDtoProperties,
    sourceIp: s.string().check(s.minLength(1)),
    transportProtocol: s.string().check(s.minLength(1)),
  }),
);
