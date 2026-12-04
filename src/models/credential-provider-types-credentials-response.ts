import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of credential returned by your configured Credential Provider */
export const CredentialProviderTypesCredentialsResponse = {
  Unknown: "Unknown",
  ApiKey: "ApiKey",
  UsernamePassword: "UsernamePassword",
  GoogleWorkloadIdentityFederation: "GoogleWorkloadIdentityFederation",
  OAuthToken: "OAuthToken",
  AwsStsFederation: "AwsStsFederation",
  X509Svid: "X509Svid",
} as const;
export type CredentialProviderTypesCredentialsResponse =
  | (typeof CredentialProviderTypesCredentialsResponse)[keyof typeof CredentialProviderTypesCredentialsResponse]
  | (string & {});

export const credentialProviderTypesCredentialsResponseSchema: EnumSchema<CredentialProviderTypesCredentialsResponse> =
  s.enumOf<CredentialProviderTypesCredentialsResponse>(CredentialProviderTypesCredentialsResponse);
