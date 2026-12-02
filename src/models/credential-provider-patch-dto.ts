import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Patch request for an individual Credential Provider */
export type CredentialProviderPatchDto = {
  /** New Name for the identified entity */
  name?: string | null;
  /** New Description for the identified entity */
  description?: string | null;
  /** New Status for the identified entity */
  isActive?: boolean | null;
  /** New Tags for the identified entity */
  tags?: TagDto[] | null;
  /** JSON representation of the Credential Provider configuration details */
  providerDetailJson?: string | null;
  /** Credential Provider Type (e.g. oauth-client-credential, username-password, etc.) */
  type?: string | null;
};

const credentialProviderPatchDtoProperties: s.Shape<CredentialProviderPatchDto> = {
  name: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  providerDetailJson: s.optionalNullable(s.string()),
  type: s.optionalNullable(s.string()),
  _keysMap: {
    providerDetailJson: "providerDetailJSON",
  },
};

export const credentialProviderPatchDtoInternalSchema: Schema<CredentialProviderPatchDto> =
  s.object<CredentialProviderPatchDto>(credentialProviderPatchDtoProperties);

export const credentialProviderPatchDtoSchema: Schema<CredentialProviderPatchDto> = s.lazySchema(() =>
  s.object<CredentialProviderPatchDto>({
    ...credentialProviderPatchDtoProperties,
    name: s.optionalNullable(s.string().check(s.maxLength(128))),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
  }),
);
