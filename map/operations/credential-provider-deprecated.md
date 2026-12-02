<!-- Generated file — do not edit; regenerated with the SDK. -->

# CredentialProviderDeprecated — operations

Accessor: `client.credentialProviderDeprecated` · Source: `src/resources/credential-provider-deprecated.ts` · 8 operations · Request and error types: namespace `CredentialProviderDeprecated`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCredentialProvider

- **Signature**: `deleteCredentialProvider(request: CredentialProviderDeprecated.DeleteCredentialProviderRequest, options?: RequestOptions): ApiPromise<undefined, CredentialProviderDeprecated.DeleteCredentialProviderError>`
- **Wire**: `DELETE /api/v1/credential-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.DeleteCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.DeleteCredentialProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProvider

- **Signature**: `getCredentialProvider(request: CredentialProviderDeprecated.GetCredentialProviderRequest, options?: RequestOptions): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.GetCredentialProviderError>`
- **Wire**: `GET /api/v1/credential-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CredentialProviderUidto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.GetCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.GetCredentialProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderUidto` | `credentialProviderUidtoSchema` | `src/models/credential-provider-uidto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviderAuthorization

- **Signature**: `getCredentialProviderAuthorization(request: CredentialProviderDeprecated.GetCredentialProviderAuthorizationRequest, options?: RequestOptions): ApiPromise<undefined, CredentialProviderDeprecated.GetCredentialProviderAuthorizationError>`
- **Wire**: `GET /api/v1/credential-providers/{id}/authorize`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.GetCredentialProviderAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error302"` [302] no body · `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.GetCredentialProviderAuthorizationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviderVerification

- **Signature**: `getCredentialProviderVerification(request: CredentialProviderDeprecated.GetCredentialProviderVerificationRequest, options?: RequestOptions): ApiPromise<GenericResponseDto, CredentialProviderDeprecated.GetCredentialProviderVerificationError>`
- **Wire**: `GET /api/v1/credential-providers/{id}/verification`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.GetCredentialProviderVerificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.GetCredentialProviderVerificationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviders

- **Signature**: `getCredentialProviders(request?: CredentialProviderDeprecated.GetCredentialProvidersRequest, options?: RequestOptions): ApiPromise<CredentialProviderUidtoCredentialProviderListDto, CredentialProviderDeprecated.GetCredentialProvidersError>`
- **Wire**: `GET /api/v1/credential-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CredentialProviderUidtoCredentialProviderListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.GetCredentialProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.GetCredentialProvidersRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderUidtoCredentialProviderListDto` | `credentialProviderUidtoCredentialProviderListDtoSchema` | `src/models/credential-provider-uidto-credential-provider-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchCredentialProvider

- **Signature**: `patchCredentialProvider(request: CredentialProviderDeprecated.PatchCredentialProviderRequest, options?: RequestOptions): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.PatchCredentialProviderError>`
- **Wire**: `PATCH /api/v1/credential-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CredentialProviderUidto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.PatchCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.PatchCredentialProviderRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `CredentialProviderPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderPatchDto` | `credentialProviderPatchDtoSchema` | `src/models/credential-provider-patch-dto.ts` |
| `CredentialProviderUidto` | `credentialProviderUidtoSchema` | `src/models/credential-provider-uidto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postCredentialProvider

- **Signature**: `postCredentialProvider(request?: CredentialProviderDeprecated.PostCredentialProviderRequest, options?: RequestOptions): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.PostCredentialProviderError>`
- **Wire**: `POST /api/v1/credential-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CredentialProviderUidto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.PostCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.PostCredentialProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `CredentialProviderDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderDto` | `credentialProviderDtoSchema` | `src/models/credential-provider-dto.ts` |
| `CredentialProviderUidto` | `credentialProviderUidtoSchema` | `src/models/credential-provider-uidto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putCredentialProvider

- **Signature**: `putCredentialProvider(request?: CredentialProviderDeprecated.PutCredentialProviderRequest, options?: RequestOptions): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.PutCredentialProviderError>`
- **Wire**: `PUT /api/v1/credential-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CredentialProviderUidto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderDeprecated.PutCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderDeprecated.PutCredentialProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `CredentialProviderDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderDto` | `credentialProviderDtoSchema` | `src/models/credential-provider-dto.ts` |
| `CredentialProviderUidto` | `credentialProviderUidtoSchema` | `src/models/credential-provider-uidto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

