import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used to connect to the target resource. Default is TCP. */
export const TransportProtocol2 = {
  Tcp: "TCP",
} as const;
export type TransportProtocol2 = (typeof TransportProtocol2)[keyof typeof TransportProtocol2] | (string & {});

export const transportProtocol2Schema: EnumSchema<TransportProtocol2> =
  s.enumOf<TransportProtocol2>(TransportProtocol2);
