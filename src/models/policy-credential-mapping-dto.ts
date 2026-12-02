import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  policyCredentialProviderMappingTypes2Schema,
  type PolicyCredentialProviderMappingTypes2,
} from "./policy-credential-provider-mapping-types2.js";

/** Access Policy Credential Mappings */
export type PolicyCredentialMappingDto = {
  /** CredentialProviderId */
  credentialProviderId: string;
  /** Mapping Type */
  mappingType: PolicyCredentialProviderMappingTypes2;
  /** AWS Access Key Id */
  accessKeyId?: string | null;
  /** Snowflake Username */
  accountName?: string | null;
  /** Header Name */
  headerName?: string | null;
  /** Header Value */
  headerValue?: string | null;
  /** HttpBody Field Path */
  httpbodyFieldPath?: string | null;
  /** HttpBody Field Value */
  httpbodyFieldValue?: string | null;
};

const policyCredentialMappingDtoProperties: s.Shape<PolicyCredentialMappingDto> = {
  credentialProviderId: s.string(),
  mappingType: policyCredentialProviderMappingTypes2Schema,
  accessKeyId: s.optionalNullable(s.string()),
  accountName: s.optionalNullable(s.string()),
  headerName: s.optionalNullable(s.string()),
  headerValue: s.optionalNullable(s.string()),
  httpbodyFieldPath: s.optionalNullable(s.string()),
  httpbodyFieldValue: s.optionalNullable(s.string()),
};

export const policyCredentialMappingDtoInternalSchema: Schema<PolicyCredentialMappingDto> =
  s.object<PolicyCredentialMappingDto>(policyCredentialMappingDtoProperties);

export const policyCredentialMappingDtoSchema: Schema<PolicyCredentialMappingDto> = s.lazySchema(() =>
  s.object<PolicyCredentialMappingDto>({
    ...policyCredentialMappingDtoProperties,
    accessKeyId: s.optionalNullable(s.string().check(s.maxLength(256), s.pattern("^[A-Z0-9]*$"))),
    accountName: s.optionalNullable(
      s.string().check(s.maxLength(256), s.pattern("^[\\p{L}a-zA-Z0-9][\\p{L}a-zA-Z0-9._-]*$")),
    ),
    headerName: s.optionalNullable(
      s.string().check(s.maxLength(256), s.pattern("^[\\p{L}a-zA-Z0-9][\\p{L}a-zA-Z0-9._-]*$")),
    ),
    headerValue: s.optionalNullable(
      s.string().check(s.maxLength(256), s.pattern("^[\\p{L}a-zA-Z0-9][\\p{L}a-zA-Z0-9._-]*$")),
    ),
    httpbodyFieldPath: s.optionalNullable(
      s.string().check(s.maxLength(256), s.pattern("^[\\p{L}a-zA-Z0-9][\\p{L}a-zA-Z0-9._-]*$")),
    ),
    httpbodyFieldValue: s.optionalNullable(
      s.string().check(s.maxLength(256), s.pattern("^[\\p{L}a-zA-Z0-9][\\p{L}a-zA-Z0-9._-]*$")),
    ),
  }),
);
