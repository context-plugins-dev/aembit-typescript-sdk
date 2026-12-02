import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { transportProtocol2Schema, type TransportProtocol2 } from "./transport-protocol2.js";

/**
 * Target resource details for which the credential is being requested. These fields are used to
 * match the request against your configured Access Policies.
 */
export type ServerWorkloadDetails = {
  /** The protocol used to connect to the target resource. Default is TCP. */
  transportProtocol?: TransportProtocol2;
  /** The hostname, IP address, or FQDN of the target resource */
  host?: string | null;
  /** The port number of the target resource. */
  port?: number;
};

export const serverWorkloadDetailsSchema: Schema<ServerWorkloadDetails> = s.object<ServerWorkloadDetails>({
  transportProtocol: s.optional(s.lazy(() => transportProtocol2Schema)),
  host: s.optionalNullable(s.string()),
  port: s.optional(s.int()),
});
