import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Patch request for an individual Integration */
export type DiscoveryIntegrationPatchDto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
};

const discoveryIntegrationPatchDtoProperties: s.Shape<DiscoveryIntegrationPatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const discoveryIntegrationPatchDtoInternalSchema: Schema<DiscoveryIntegrationPatchDto> =
  s.object<DiscoveryIntegrationPatchDto>(discoveryIntegrationPatchDtoProperties);

export const discoveryIntegrationPatchDtoSchema: Schema<DiscoveryIntegrationPatchDto> = s.lazySchema(() =>
  s.object<DiscoveryIntegrationPatchDto>({
    ...discoveryIntegrationPatchDtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
