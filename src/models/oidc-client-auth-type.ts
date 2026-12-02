import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OidcClientAuthType = {
  KeyPair: "KeyPair",
  ClientSecret: "ClientSecret",
} as const;
export type OidcClientAuthType = (typeof OidcClientAuthType)[keyof typeof OidcClientAuthType] | (string & {});

export const oidcClientAuthTypeSchema: EnumSchema<OidcClientAuthType> =
  s.enumOf<OidcClientAuthType>(OidcClientAuthType);
