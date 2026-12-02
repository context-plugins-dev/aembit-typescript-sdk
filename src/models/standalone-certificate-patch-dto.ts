import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Patch Request for an Individual Standalone Certificate Authority */
export type StandaloneCertificatePatchDto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
  leafLifetime?: number | null;
};

const standaloneCertificatePatchDtoProperties: s.Shape<StandaloneCertificatePatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  leafLifetime: s.optionalNullable(s.int()),
};

export const standaloneCertificatePatchDtoInternalSchema: Schema<StandaloneCertificatePatchDto> =
  s.object<StandaloneCertificatePatchDto>(standaloneCertificatePatchDtoProperties);

export const standaloneCertificatePatchDtoSchema: Schema<StandaloneCertificatePatchDto> = s.lazySchema(() =>
  s.object<StandaloneCertificatePatchDto>({
    ...standaloneCertificatePatchDtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
