import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of credential being requested from your configured Credential Provider */
export const CredentialProviderTypesCredentialsRequest = {
  Unknown: "Unknown",
  ApiKey: "ApiKey",
  UsernamePassword: "UsernamePassword",
  GoogleWorkloadIdentityFederation: "GoogleWorkloadIdentityFederation",
  OAuthToken: "OAuthToken",
  AwsStsFederation: "AwsStsFederation",
  X509Svid: "X509Svid",
} as const;
export type CredentialProviderTypesCredentialsRequest =
  | (typeof CredentialProviderTypesCredentialsRequest)[keyof typeof CredentialProviderTypesCredentialsRequest]
  | (string & {});

export const credentialProviderTypesCredentialsRequestSchema: EnumSchema<CredentialProviderTypesCredentialsRequest> =
  s.enumOf<CredentialProviderTypesCredentialsRequest>(CredentialProviderTypesCredentialsRequest);
