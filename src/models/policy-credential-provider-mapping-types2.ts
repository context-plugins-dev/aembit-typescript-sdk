import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Mapping Type */
export const PolicyCredentialProviderMappingTypes2 = {
  None: "None",
  AccountName: "AccountName",
  HttpHeader: "HttpHeader",
  HttpBody: "HttpBody",
  AccessKeyId: "AccessKeyId",
} as const;
export type PolicyCredentialProviderMappingTypes2 =
  | (typeof PolicyCredentialProviderMappingTypes2)[keyof typeof PolicyCredentialProviderMappingTypes2]
  | (string & {});

export const policyCredentialProviderMappingTypes2Schema: EnumSchema<PolicyCredentialProviderMappingTypes2> =
  s.enumOf<PolicyCredentialProviderMappingTypes2>(PolicyCredentialProviderMappingTypes2);
