import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Individual Standalone Certificate Authority */
export type StandaloneCertificateRequestDto = {
  externalId?: string;
  /** Name of the Entity */
  name: string;
  /** Description of the Entity */
  description?: string | null;
  /** True/False value that determines if this entity is Active or Disabled */
  isActive: boolean;
  tags?: TagDto[] | null;
  createdAt?: Date;
  modifiedAt?: Date | null;
  createdBy?: string | null;
  modifiedBy?: string | null;
  /** ID of the Resource Set in which this Access Entity exists */
  resourceSet: string;
  /** Leaf certificate lifetime value for this Standalone Certificate Authority */
  leafLifetime: number;
};

const standaloneCertificateRequestDtoProperties: s.Shape<StandaloneCertificateRequestDto> = {
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  resourceSet: s.string(),
  leafLifetime: s.int(),
};

export const standaloneCertificateRequestDtoInternalSchema: Schema<StandaloneCertificateRequestDto> =
  s.object<StandaloneCertificateRequestDto>(standaloneCertificateRequestDtoProperties);

export const standaloneCertificateRequestDtoSchema: Schema<StandaloneCertificateRequestDto> = s.lazySchema(
  () =>
    s.object<StandaloneCertificateRequestDto>({
      ...standaloneCertificateRequestDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    }),
);
