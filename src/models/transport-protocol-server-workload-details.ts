import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used to connect to the target resource. Default is TCP. */
export const TransportProtocolServerWorkloadDetails = {
  Tcp: "TCP",
} as const;
export type TransportProtocolServerWorkloadDetails =
  | (typeof TransportProtocolServerWorkloadDetails)[keyof typeof TransportProtocolServerWorkloadDetails]
  | (string & {});

export const transportProtocolServerWorkloadDetailsSchema: EnumSchema<TransportProtocolServerWorkloadDetails> =
  s.enumOf<TransportProtocolServerWorkloadDetails>(TransportProtocolServerWorkloadDetails);
