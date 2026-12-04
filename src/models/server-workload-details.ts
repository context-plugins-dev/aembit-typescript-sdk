import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  transportProtocolServerWorkloadDetailsSchema,
  type TransportProtocolServerWorkloadDetails,
} from "./transport-protocol-server-workload-details.js";

/**
 * Target resource details for which the credential is being requested. These fields are used to
 * match the request against your configured Access Policies.
 */
export type ServerWorkloadDetails = {
  /** The protocol used to connect to the target resource. Default is TCP. */
  transportProtocol?: TransportProtocolServerWorkloadDetails;
  /** The hostname, IP address, or FQDN of the target resource */
  host?: string | null;
  /** The port number of the target resource. */
  port?: number;
};

export const serverWorkloadDetailsSchema: Schema<ServerWorkloadDetails> = s.object<ServerWorkloadDetails>({
  transportProtocol: s.optional(s.lazy(() => transportProtocolServerWorkloadDetailsSchema)),
  host: s.optionalNullable(s.string()),
  port: s.optional(s.int()),
});
