import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  credentialProviderUidtoInternalSchema,
  credentialProviderUidtoSchema,
  type CredentialProviderUidto,
} from "./credential-provider-uidto.js";

/** Page of Credential Providers */
export type CredentialProviderUidtoCredentialProviderListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Credential Providers */
  recordsTotal?: number;
  /** Page of Credential Providers */
  credentialProviders?: CredentialProviderUidto[] | null;
};

const credentialProviderUidtoCredentialProviderListDtoProperties: s.Shape<CredentialProviderUidtoCredentialProviderListDto> =
  {
    page: s.optional(s.int()),
    perPage: s.optional(s.int()),
    order: s.optionalNullable(s.string()),
    statusCode: s.optional(s.int()),
    recordsTotal: s.optional(s.int()),
    credentialProviders: s.optionalNullable(s.array(s.lazy(() => credentialProviderUidtoInternalSchema))),
  };

export const credentialProviderUidtoCredentialProviderListDtoInternalSchema: Schema<CredentialProviderUidtoCredentialProviderListDto> =
  s.object<CredentialProviderUidtoCredentialProviderListDto>(
    credentialProviderUidtoCredentialProviderListDtoProperties,
  );

export const credentialProviderUidtoCredentialProviderListDtoSchema: Schema<CredentialProviderUidtoCredentialProviderListDto> =
  s.lazySchema(() =>
    s.object<CredentialProviderUidtoCredentialProviderListDto>({
      ...credentialProviderUidtoCredentialProviderListDtoProperties,
      credentialProviders: s.optionalNullable(s.array(s.lazy(() => credentialProviderUidtoSchema))),
    }),
  );
