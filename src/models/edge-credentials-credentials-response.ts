import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Credential data returned by your configured Credential Provider */
export type EdgeCredentialsCredentialsResponse = {
  /** API key credential for authenticating to target services */
  apiKey?: string | null;
  /**
   * Bearer token credential for authenticating to target services/ This field contains the result
   * for: GoogleWorkloadIdentityFederation (GCP WIF Token), GitLab, GitHub, and generic JWT/OIDC
   * credentials.
   */
  token?: string | null;
  /** Username for basic authentication credentials */
  username?: string | null;
  /** Password for basic authentication credentials */
  password?: string | null;
  /** AWS access key ID for programmatic access */
  awsAccessKeyId?: string | null;
  /** AWS secret access key for programmatic access */
  awsSecretAccessKey?: string | null;
  /** AWS session token for temporary credentials */
  awsSessionToken?: string | null;
};

export const edgeCredentialsCredentialsResponseSchema: Schema<EdgeCredentialsCredentialsResponse> =
  s.object<EdgeCredentialsCredentialsResponse>({
    apiKey: s.optionalNullable(s.string()),
    token: s.optionalNullable(s.string()),
    username: s.optionalNullable(s.string()),
    password: s.optionalNullable(s.string()),
    awsAccessKeyId: s.optionalNullable(s.string()),
    awsSecretAccessKey: s.optionalNullable(s.string()),
    awsSessionToken: s.optionalNullable(s.string()),
  });
