import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Patch Request for an individual Credential Provider Integration */
export type CredentialProviderIntegrationPatchDto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
};

const credentialProviderIntegrationPatchDtoProperties: s.Shape<CredentialProviderIntegrationPatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
};

export const credentialProviderIntegrationPatchDtoInternalSchema: Schema<CredentialProviderIntegrationPatchDto> =
  s.object<CredentialProviderIntegrationPatchDto>(credentialProviderIntegrationPatchDtoProperties);

export const credentialProviderIntegrationPatchDtoSchema: Schema<CredentialProviderIntegrationPatchDto> =
  s.lazySchema(() =>
    s.object<CredentialProviderIntegrationPatchDto>({
      ...credentialProviderIntegrationPatchDtoProperties,
      name: s.optionalNullable(s.string().check(s.maxLength(128))),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    }),
  );
