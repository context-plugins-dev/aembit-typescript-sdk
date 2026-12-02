import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of credential returned by your configured Credential Provider */
export const CredentialProviderTypes3 = {
  Unknown: "Unknown",
  ApiKey: "ApiKey",
  UsernamePassword: "UsernamePassword",
  GoogleWorkloadIdentityFederation: "GoogleWorkloadIdentityFederation",
  OAuthToken: "OAuthToken",
  AwsStsFederation: "AwsStsFederation",
  X509Svid: "X509Svid",
} as const;
export type CredentialProviderTypes3 =
  | (typeof CredentialProviderTypes3)[keyof typeof CredentialProviderTypes3]
  | (string & {});

export const credentialProviderTypes3Schema: EnumSchema<CredentialProviderTypes3> =
  s.enumOf<CredentialProviderTypes3>(CredentialProviderTypes3);
