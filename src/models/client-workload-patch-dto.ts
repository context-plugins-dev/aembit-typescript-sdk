import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  clientWorkloadIdentityDtoInternalSchema,
  clientWorkloadIdentityDtoSchema,
  type ClientWorkloadIdentityDto,
} from "./client-workload-identity-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

export type ClientWorkloadPatchDto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
  identities?: ClientWorkloadIdentityDto[] | null;
};

const clientWorkloadPatchDtoProperties: s.Shape<ClientWorkloadPatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  identities: s.optionalNullable(s.array(s.lazy(() => clientWorkloadIdentityDtoInternalSchema))),
};

export const clientWorkloadPatchDtoInternalSchema: Schema<ClientWorkloadPatchDto> =
  s.object<ClientWorkloadPatchDto>(clientWorkloadPatchDtoProperties);

export const clientWorkloadPatchDtoSchema: Schema<ClientWorkloadPatchDto> = s.lazySchema(() =>
  s.object<ClientWorkloadPatchDto>({
    ...clientWorkloadPatchDtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    identities: s.optionalNullable(s.array(s.lazy(() => clientWorkloadIdentityDtoSchema))),
  }),
);
