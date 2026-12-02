import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PolicyCredentialProviderMappingTypes = {
  None: "None",
  AccountName: "AccountName",
  HttpHeader: "HttpHeader",
  HttpBody: "HttpBody",
  AccessKeyId: "AccessKeyId",
} as const;
export type PolicyCredentialProviderMappingTypes =
  | (typeof PolicyCredentialProviderMappingTypes)[keyof typeof PolicyCredentialProviderMappingTypes]
  | (string & {});

export const policyCredentialProviderMappingTypesSchema: EnumSchema<PolicyCredentialProviderMappingTypes> =
  s.enumOf<PolicyCredentialProviderMappingTypes>(PolicyCredentialProviderMappingTypes);
