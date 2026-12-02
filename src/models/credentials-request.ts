import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  clientWorkloadDetails1AembitEdgeCredentialsApiSchema,
  type ClientWorkloadDetails1AembitEdgeCredentialsApi,
} from "./client-workload-details1-aembit-edge-credentials-api.js";
import { connectionMetadata1Schema, type ConnectionMetadata1 } from "./connection-metadata1.js";
import {
  credentialProviderTypes2Schema,
  type CredentialProviderTypes2,
} from "./credential-provider-types2.js";
import { serverWorkloadDetails1Schema, type ServerWorkloadDetails1 } from "./server-workload-details1.js";

/** Request payload for retrieving credentials for a Client Workload */
export type CredentialsRequest = {
  /**
   * Identity and attestation details for the client workload requesting credentials. Populate this
   * object with the same workload identity context used for /edge/v1/auth, including any
   * platform-specific attestation fields required for that workload type (for example, Kubernetes
   * service account token, OIDC identity token, or cloud instance attestation data). These fields
   * are evaluated as part of access policy matching for the credentials request.
   */
  client: ClientWorkloadDetails1AembitEdgeCredentialsApi;
  /** Target resource details for which the credential is being requested. */
  server: ServerWorkloadDetails1;
  /** Type of credential being requested from your configured Credential Provider */
  credentialType: CredentialProviderTypes2;
  /**
   * Filter values to be used if your access policy is configured with multiple credential providers
   */
  connectionMetadata?: ConnectionMetadata1;
  certSigningRequest?: string | null;
};

export const credentialsRequestSchema: Schema<CredentialsRequest> = s.object<CredentialsRequest>({
  client: clientWorkloadDetails1AembitEdgeCredentialsApiSchema,
  server: serverWorkloadDetails1Schema,
  credentialType: credentialProviderTypes2Schema,
  connectionMetadata: s.optional(s.lazy(() => connectionMetadata1Schema)),
  certSigningRequest: s.optionalNullable(s.string()),
});
