import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  credentialProviderTypesCredentialsResponseSchema,
  type CredentialProviderTypesCredentialsResponse,
} from "./credential-provider-types-credentials-response.js";
import {
  edgeCredentialsCredentialsResponseSchema,
  type EdgeCredentialsCredentialsResponse,
} from "./edge-credentials-credentials-response.js";

/** Response containing credentials that a Client Workload requests with expiration details */
export type CredentialsResponseEdgeApiGetCredentials = {
  /** Type of credential returned by your configured Credential Provider */
  credentialType?: CredentialProviderTypesCredentialsResponse;
  /** Token expiration time in ISO 8601 format, null for non-expiring credentials */
  expiresAt?: Date | null;
  /** Credential data returned by your configured Credential Provider */
  data?: EdgeCredentialsCredentialsResponse;
};

export const credentialsResponseEdgeApiGetCredentialsSchema: Schema<CredentialsResponseEdgeApiGetCredentials> =
  s.object<CredentialsResponseEdgeApiGetCredentials>({
    credentialType: s.optional(s.lazy(() => credentialProviderTypesCredentialsResponseSchema)),
    expiresAt: s.optionalNullable(s.dateTime()),
    data: s.optional(s.lazy(() => edgeCredentialsCredentialsResponseSchema)),
  });
