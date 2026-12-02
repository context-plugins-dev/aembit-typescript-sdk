import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of credential being requested from your configured Credential Provider. Note: Use
 * 'OAuthToken' for Azure Entra ID, Microsoft, and generic OAuth2 providers.
 */
export const CredentialProviderTypes = {
  Unknown: "Unknown",
  ApiKey: "ApiKey",
  UsernamePassword: "UsernamePassword",
  GoogleWorkloadIdentityFederation: "GoogleWorkloadIdentityFederation",
  OAuthToken: "OAuthToken",
  AwsStsFederation: "AwsStsFederation",
  X509Svid: "X509Svid",
} as const;
export type CredentialProviderTypes =
  | (typeof CredentialProviderTypes)[keyof typeof CredentialProviderTypes]
  | (string & {});

export const credentialProviderTypesSchema: EnumSchema<CredentialProviderTypes> =
  s.enumOf<CredentialProviderTypes>(CredentialProviderTypes);
