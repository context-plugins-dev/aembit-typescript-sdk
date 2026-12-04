import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Mapping Type */
export const PolicyCredentialProviderMappingTypesPolicyCredentialMappingDto = {
  None: "None",
  AccountName: "AccountName",
  HttpHeader: "HttpHeader",
  HttpBody: "HttpBody",
  AccessKeyId: "AccessKeyId",
} as const;
export type PolicyCredentialProviderMappingTypesPolicyCredentialMappingDto =
  | (typeof PolicyCredentialProviderMappingTypesPolicyCredentialMappingDto)[keyof typeof PolicyCredentialProviderMappingTypesPolicyCredentialMappingDto]
  | (string & {});

export const policyCredentialProviderMappingTypesPolicyCredentialMappingDtoSchema: EnumSchema<PolicyCredentialProviderMappingTypesPolicyCredentialMappingDto> =
  s.enumOf<PolicyCredentialProviderMappingTypesPolicyCredentialMappingDto>(
    PolicyCredentialProviderMappingTypesPolicyCredentialMappingDto,
  );
