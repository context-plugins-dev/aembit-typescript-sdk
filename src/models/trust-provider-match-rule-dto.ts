import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Individual Match Rule to enforce during Trust Provider attestation */
export type TrustProviderMatchRuleDto = {
  /** Match Rule Attribute */
  attribute: string;
  /** Match Rule Attribute Value */
  value: string;
  /** Match Rule Attribute Key */
  key?: string | null;
};

const trustProviderMatchRuleDtoProperties: s.Shape<TrustProviderMatchRuleDto> = {
  attribute: s.string(),
  value: s.string(),
  key: s.optionalNullable(s.string()),
};

export const trustProviderMatchRuleDtoInternalSchema: Schema<TrustProviderMatchRuleDto> =
  s.object<TrustProviderMatchRuleDto>(trustProviderMatchRuleDtoProperties);

export const trustProviderMatchRuleDtoSchema: Schema<TrustProviderMatchRuleDto> = s.lazySchema(() =>
  s.object<TrustProviderMatchRuleDto>({
    ...trustProviderMatchRuleDtoProperties,
    attribute: s.string().check(s.minLength(1)),
    value: s.string().check(s.minLength(1)),
  }),
);
