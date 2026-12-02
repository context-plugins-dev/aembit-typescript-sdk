import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  policyExternalDtoInternalSchema,
  policyExternalDtoSchema,
  type PolicyExternalDto,
} from "./policy-external-dto.js";

/** Page of Access Policies */
export type PolicyListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Access Policies */
  recordsTotal?: number;
  /** Page of Access Policies */
  accessPolicies?: PolicyExternalDto[] | null;
};

const policyListDtoProperties: s.Shape<PolicyListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  accessPolicies: s.optionalNullable(s.array(s.lazy(() => policyExternalDtoInternalSchema))),
};

export const policyListDtoInternalSchema: Schema<PolicyListDto> =
  s.object<PolicyListDto>(policyListDtoProperties);

export const policyListDtoSchema: Schema<PolicyListDto> = s.lazySchema(() =>
  s.object<PolicyListDto>({
    ...policyListDtoProperties,
    accessPolicies: s.optionalNullable(s.array(s.lazy(() => policyExternalDtoSchema))),
  }),
);
