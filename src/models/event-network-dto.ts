import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type EventNetworkDto = {
  clientWorkloadIp?: string | null;
  clientWorkloadPort?: number;
  serverWorkloadIp?: string | null;
  serverWorkloadPort?: number | null;
  proxyPort?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, unknown>;
};

export const eventNetworkDtoSchema: Schema<EventNetworkDto> = s.object<EventNetworkDto>(
  {
    clientWorkloadIp: s.optionalNullable(s.string()),
    clientWorkloadPort: s.optional(s.int()),
    serverWorkloadIp: s.optionalNullable(s.string()),
    serverWorkloadPort: s.optionalNullable(s.int()),
    proxyPort: s.optionalNullable(s.int()),
    _keysMap: {
      clientWorkloadIp: "clientWorkloadIP",
      serverWorkloadIp: "serverWorkloadIP",
    },
  },
  { additionalProperties: s.unknown() },
);
