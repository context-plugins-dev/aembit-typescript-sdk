import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  clientWorkloadDetailsCredentialsRequestSchema,
  type ClientWorkloadDetailsCredentialsRequest,
} from "./client-workload-details-credentials-request.js";
import {
  connectionMetadataCredentialsRequestSchema,
  type ConnectionMetadataCredentialsRequest,
} from "./connection-metadata-credentials-request.js";
import {
  credentialProviderTypesCredentialsRequestSchema,
  type CredentialProviderTypesCredentialsRequest,
} from "./credential-provider-types-credentials-request.js";
import {
  serverWorkloadDetailsCredentialsRequestSchema,
  type ServerWorkloadDetailsCredentialsRequest,
} from "./server-workload-details-credentials-request.js";

/** Request payload for retrieving credentials for a Client Workload */
export type CredentialsRequest = {
  /**
   * Identity and attestation details for the client workload requesting credentials. Populate this
   * object with the same workload identity context used for /edge/v1/auth, including any
   * platform-specific attestation fields required for that workload type (for example, Kubernetes
   * service account token, OIDC identity token, or cloud instance attestation data). These fields
   * are evaluated as part of access policy matching for the credentials request.
   */
  client: ClientWorkloadDetailsCredentialsRequest;
  /** Target resource details for which the credential is being requested. */
  server: ServerWorkloadDetailsCredentialsRequest;
  /** Type of credential being requested from your configured Credential Provider */
  credentialType: CredentialProviderTypesCredentialsRequest;
  /**
   * Filter values to be used if your access policy is configured with multiple credential providers
   */
  connectionMetadata?: ConnectionMetadataCredentialsRequest;
  certSigningRequest?: string | null;
};

export const credentialsRequestSchema: Schema<CredentialsRequest> = s.object<CredentialsRequest>({
  client: clientWorkloadDetailsCredentialsRequestSchema,
  server: serverWorkloadDetailsCredentialsRequestSchema,
  credentialType: credentialProviderTypesCredentialsRequestSchema,
  connectionMetadata: s.optional(s.lazy(() => connectionMetadataCredentialsRequestSchema)),
  certSigningRequest: s.optionalNullable(s.string()),
});
