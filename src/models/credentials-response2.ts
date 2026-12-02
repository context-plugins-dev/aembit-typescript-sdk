import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  credentialProviderTypes3Schema,
  type CredentialProviderTypes3,
} from "./credential-provider-types3.js";
import { edgeCredentials2Schema, type EdgeCredentials2 } from "./edge-credentials2.js";

/** Response containing credentials that a Client Workload requests with expiration details */
export type CredentialsResponse2 = {
  /** Type of credential returned by your configured Credential Provider */
  credentialType?: CredentialProviderTypes3;
  /** Token expiration time in ISO 8601 format, null for non-expiring credentials */
  expiresAt?: Date | null;
  /** Credential data returned by your configured Credential Provider */
  data?: EdgeCredentials2;
};

export const credentialsResponse2Schema: Schema<CredentialsResponse2> = s.object<CredentialsResponse2>({
  credentialType: s.optional(s.lazy(() => credentialProviderTypes3Schema)),
  expiresAt: s.optionalNullable(s.dateTime()),
  data: s.optional(s.lazy(() => edgeCredentials2Schema)),
});
