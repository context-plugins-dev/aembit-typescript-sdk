import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  clientWorkloadDetailsAuthRequestSchema,
  type ClientWorkloadDetailsAuthRequest,
} from "./client-workload-details-auth-request.js";

/**
 * Identity and attestation information for Client Workload authentication. This request initiates a
 * session with the Aembit Edge API by providing proof of workload identity via a configured Trust
 * Provider.
 */
export type AuthRequest = {
  /**
   * The Aembit ARN of the Trust Provider configured to attest this workload. Format:
   * 'aembit:{stack}:{tenant}:identity:{type}:{uuid}' Where to find it: In the Aembit Admin UI,
   * navigate to 'Trust Providers', select your provider, and copy the value from the 'ID' field.
   */
  clientId: string;
  /** Client Workload identifiers for authentication */
  client: ClientWorkloadDetailsAuthRequest;
};

const authRequestProperties: s.Shape<AuthRequest> = {
  clientId: s.string(),
  client: clientWorkloadDetailsAuthRequestSchema,
};

export const authRequestInternalSchema: Schema<AuthRequest> = s.object<AuthRequest>(authRequestProperties);

export const authRequestSchema: Schema<AuthRequest> = s.lazySchema(() =>
  s.object<AuthRequest>({
    ...authRequestProperties,
    clientId: s.string().check(s.minLength(1)),
  }),
);
