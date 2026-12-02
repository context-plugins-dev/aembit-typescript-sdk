import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ClientWorkloadIdentityDto = {
  type?: string | null;
  value: string;
  key?: string | null;
};

const clientWorkloadIdentityDtoProperties: s.Shape<ClientWorkloadIdentityDto> = {
  type: s.optionalNullable(s.string()),
  value: s.string(),
  key: s.optionalNullable(s.string()),
};

export const clientWorkloadIdentityDtoInternalSchema: Schema<ClientWorkloadIdentityDto> =
  s.object<ClientWorkloadIdentityDto>(clientWorkloadIdentityDtoProperties);

export const clientWorkloadIdentityDtoSchema: Schema<ClientWorkloadIdentityDto> = s.lazySchema(() =>
  s.object<ClientWorkloadIdentityDto>({
    ...clientWorkloadIdentityDtoProperties,
    type: s.optionalNullable(s.string().check(s.maxLength(255))),
    value: s.string().check(s.minLength(1)),
    key: s.optionalNullable(s.string().check(s.maxLength(255))),
  }),
);
