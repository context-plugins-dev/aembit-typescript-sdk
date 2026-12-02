<!-- Generated file — do not edit; regenerated with the SDK. -->

# CredentialProviderV2 — operations

Accessor: `client.credentialProviderV2` · Source: `src/resources/credential-provider-v2.ts` · 8 operations · Request and error types: namespace `CredentialProviderV2`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCredentialProvider2

- **Signature**: `deleteCredentialProvider2(request: CredentialProviderV2.DeleteCredentialProvider2Request, options?: RequestOptions): ApiPromise<undefined, CredentialProviderV2.DeleteCredentialProvider2Error>`
- **Wire**: `DELETE /api/v2/credential-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.DeleteCredentialProvider2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.DeleteCredentialProvider2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviderAuthorizationV2

- **Signature**: `getCredentialProviderAuthorizationV2(request: CredentialProviderV2.GetCredentialProviderAuthorizationV2Request, options?: RequestOptions): ApiPromise<undefined, CredentialProviderV2.GetCredentialProviderAuthorizationV2Error>`
- **Wire**: `GET /api/v2/credential-providers/{id}/authorize`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.GetCredentialProviderAuthorizationV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error302"` [302] no body · `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.GetCredentialProviderAuthorizationV2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviderVerificationV2

- **Signature**: `getCredentialProviderVerificationV2(request: CredentialProviderV2.GetCredentialProviderVerificationV2Request, options?: RequestOptions): ApiPromise<GenericResponseDto, CredentialProviderV2.GetCredentialProviderVerificationV2Error>`
- **Wire**: `GET /api/v2/credential-providers/{id}/verification`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.GetCredentialProviderVerificationV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.GetCredentialProviderVerificationV2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProvider2

- **Signature**: `getCredentialProvider2(request: CredentialProviderV2.GetCredentialProvider2Request, options?: RequestOptions): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.GetCredentialProvider2Error>`
- **Wire**: `GET /api/v2/credential-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV2CredentialProvidersResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.GetCredentialProvider2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.GetCredentialProvider2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2CredentialProvidersResponse` | `apiV2CredentialProvidersResponseSchema` | `src/models/unions/api-v2-credential-providers-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProvidersV2

- **Signature**: `getCredentialProvidersV2(request?: CredentialProviderV2.GetCredentialProvidersV2Request, options?: RequestOptions): ApiPromise<CredentialProviderV2DtoCredentialProviderListDto, CredentialProviderV2.GetCredentialProvidersV2Error>`
- **Wire**: `GET /api/v2/credential-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CredentialProviderV2DtoCredentialProviderListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.GetCredentialProvidersV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.GetCredentialProvidersV2Request` (6):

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
| `CredentialProviderV2DtoCredentialProviderListDto` | `credentialProviderV2DtoCredentialProviderListDtoSchema` | `src/models/credential-provider-v2-dto-credential-provider-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchCredentialProviderV2

- **Signature**: `patchCredentialProviderV2(request: CredentialProviderV2.PatchCredentialProviderV2Request, options?: RequestOptions): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.PatchCredentialProviderV2Error>`
- **Wire**: `PATCH /api/v2/credential-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2CredentialProvidersResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.PatchCredentialProviderV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.PatchCredentialProviderV2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `CredentialProviderPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderPatchDto` | `credentialProviderPatchDtoSchema` | `src/models/credential-provider-patch-dto.ts` |
| `ApiV2CredentialProvidersResponse` | `apiV2CredentialProvidersResponseSchema` | `src/models/unions/api-v2-credential-providers-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postCredentialProvider2

- **Signature**: `postCredentialProvider2(request?: CredentialProviderV2.PostCredentialProvider2Request, options?: RequestOptions): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.PostCredentialProvider2Error>`
- **Wire**: `POST /api/v2/credential-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2CredentialProvidersResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.PostCredentialProvider2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.PostCredentialProvider2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ApiV2CredentialProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2CredentialProvidersRequest` | `apiV2CredentialProvidersRequestSchema` | `src/models/unions/api-v2-credential-providers-request.ts` |
| `ApiV2CredentialProvidersResponse` | `apiV2CredentialProvidersResponseSchema` | `src/models/unions/api-v2-credential-providers-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putCredentialProvider2

- **Signature**: `putCredentialProvider2(request?: CredentialProviderV2.PutCredentialProvider2Request, options?: RequestOptions): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.PutCredentialProvider2Error>`
- **Wire**: `PUT /api/v2/credential-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2CredentialProvidersResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderV2.PutCredentialProvider2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderV2.PutCredentialProvider2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ApiV2CredentialProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2CredentialProvidersRequest` | `apiV2CredentialProvidersRequestSchema` | `src/models/unions/api-v2-credential-providers-request.ts` |
| `ApiV2CredentialProvidersResponse` | `apiV2CredentialProvidersResponseSchema` | `src/models/unions/api-v2-credential-providers-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

