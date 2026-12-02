import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of credential being requested from your configured Credential Provider */
export const CredentialProviderTypes2 = {
  Unknown: "Unknown",
  ApiKey: "ApiKey",
  UsernamePassword: "UsernamePassword",
  GoogleWorkloadIdentityFederation: "GoogleWorkloadIdentityFederation",
  OAuthToken: "OAuthToken",
  AwsStsFederation: "AwsStsFederation",
  X509Svid: "X509Svid",
} as const;
export type CredentialProviderTypes2 =
  | (typeof CredentialProviderTypes2)[keyof typeof CredentialProviderTypes2]
  | (string & {});

export const credentialProviderTypes2Schema: EnumSchema<CredentialProviderTypes2> =
  s.enumOf<CredentialProviderTypes2>(CredentialProviderTypes2);
