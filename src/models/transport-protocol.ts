import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TransportProtocol = {
  Tcp: "TCP",
} as const;
export type TransportProtocol = (typeof TransportProtocol)[keyof typeof TransportProtocol] | (string & {});

export const transportProtocolSchema: EnumSchema<TransportProtocol> =
  s.enumOf<TransportProtocol>(TransportProtocol);
