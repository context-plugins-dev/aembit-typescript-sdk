import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  credentialProviderInternalSchema,
  credentialProviderSchema,
  type CredentialProvider,
} from "./unions/credential-provider.js";

/** Page of Credential Providers */
export type CredentialProviderV2DtoCredentialProviderListDto = {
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
  credentialProviders?: CredentialProvider[] | null;
};

const credentialProviderV2DtoCredentialProviderListDtoProperties: s.Shape<CredentialProviderV2DtoCredentialProviderListDto> =
  {
    page: s.optional(s.int()),
    perPage: s.optional(s.int()),
    order: s.optionalNullable(s.string()),
    statusCode: s.optional(s.int()),
    recordsTotal: s.optional(s.int()),
    credentialProviders: s.optionalNullable(s.array(s.lazy(() => credentialProviderInternalSchema))),
  };

export const credentialProviderV2DtoCredentialProviderListDtoInternalSchema: Schema<CredentialProviderV2DtoCredentialProviderListDto> =
  s.object<CredentialProviderV2DtoCredentialProviderListDto>(
    credentialProviderV2DtoCredentialProviderListDtoProperties,
  );

export const credentialProviderV2DtoCredentialProviderListDtoSchema: Schema<CredentialProviderV2DtoCredentialProviderListDto> =
  s.lazySchema(() =>
    s.object<CredentialProviderV2DtoCredentialProviderListDto>({
      ...credentialProviderV2DtoCredentialProviderListDtoProperties,
      credentialProviders: s.optionalNullable(s.array(s.lazy(() => credentialProviderSchema))),
    }),
  );
