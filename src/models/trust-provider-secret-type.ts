import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TrustProviderSecretType = {
  Certificate: "Certificate",
  SymmetricKey: "SymmetricKey",
} as const;
export type TrustProviderSecretType =
  | (typeof TrustProviderSecretType)[keyof typeof TrustProviderSecretType]
  | (string & {});

export const trustProviderSecretTypeSchema: EnumSchema<TrustProviderSecretType> =
  s.enumOf<TrustProviderSecretType>(TrustProviderSecretType);
