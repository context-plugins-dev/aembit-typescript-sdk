import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Individual Standalone Certificate Authority */
export type StandaloneCertificateResponseDto = {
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
  /** Not before value of the Root CA for this Standalone Certificate Authority */
  notBefore?: Date;
  /** Not after value of the Root CA for this Standalone Certificate Authority */
  notAfter?: Date;
  /** Client Workloads associated with this Standalone Certificate Authority */
  clientWorkloadCount?: number | null;
};

const standaloneCertificateResponseDtoProperties: s.Shape<StandaloneCertificateResponseDto> = {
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
  notBefore: s.optional(s.dateTime()),
  notAfter: s.optional(s.dateTime()),
  clientWorkloadCount: s.optionalNullable(s.int()),
};

export const standaloneCertificateResponseDtoInternalSchema: Schema<StandaloneCertificateResponseDto> =
  s.object<StandaloneCertificateResponseDto>(standaloneCertificateResponseDtoProperties);

export const standaloneCertificateResponseDtoSchema: Schema<StandaloneCertificateResponseDto> = s.lazySchema(
  () =>
    s.object<StandaloneCertificateResponseDto>({
      ...standaloneCertificateResponseDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    }),
);
