import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { trustProviderSecretTypeSchema, type TrustProviderSecretType } from "./trust-provider-secret-type.js";

export type TrustProviderSecretSlimDto = {
  externalId?: string;
  secret: string;
  type?: TrustProviderSecretType;
};

const trustProviderSecretSlimDtoProperties: s.Shape<TrustProviderSecretSlimDto> = {
  externalId: s.optional(s.string()),
  secret: s.string(),
  type: s.optional(s.lazy(() => trustProviderSecretTypeSchema)),
};

export const trustProviderSecretSlimDtoInternalSchema: Schema<TrustProviderSecretSlimDto> =
  s.object<TrustProviderSecretSlimDto>(trustProviderSecretSlimDtoProperties);

export const trustProviderSecretSlimDtoSchema: Schema<TrustProviderSecretSlimDto> = s.lazySchema(() =>
  s.object<TrustProviderSecretSlimDto>({
    ...trustProviderSecretSlimDtoProperties,
    secret: s.string().check(s.minLength(1)),
  }),
);
