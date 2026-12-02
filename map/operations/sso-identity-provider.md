<!-- Generated file — do not edit; regenerated with the SDK. -->

# SsoIdentityProvider — operations

Accessor: `client.ssoIdentityProvider` · Source: `src/resources/sso-identity-provider.ts` · 7 operations · Request and error types: namespace `SsoIdentityProvider`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteIdentityProvider

- **Signature**: `deleteIdentityProvider(request: SsoIdentityProvider.DeleteIdentityProviderRequest, options?: RequestOptions): ApiPromise<undefined, SsoIdentityProvider.DeleteIdentityProviderError>`
- **Wire**: `DELETE /api/v1/sso-idps/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoIdentityProvider.DeleteIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoIdentityProvider.DeleteIdentityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getIdentityProvider

- **Signature**: `getIdentityProvider(request: SsoIdentityProvider.GetIdentityProviderRequest, options?: RequestOptions): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.GetIdentityProviderError>`
- **Wire**: `GET /api/v1/sso-idps/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1SsoIdpsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoIdentityProvider.GetIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoIdentityProvider.GetIdentityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SsoIdpsResponse` | `apiV1SsoIdpsResponseSchema` | `src/models/unions/api-v1-sso-idps-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getIdentityProviderVerification

- **Signature**: `getIdentityProviderVerification(request: SsoIdentityProvider.GetIdentityProviderVerificationRequest, options?: RequestOptions): ApiPromise<GenericResponseDto, SsoIdentityProvider.GetIdentityProviderVerificationError>`
- **Wire**: `GET /api/v1/sso-idps/{id}/verification`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoIdentityProvider.GetIdentityProviderVerificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoIdentityProvider.GetIdentityProviderVerificationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getIdentityProviders

- **Signature**: `getIdentityProviders(request?: SsoIdentityProvider.GetIdentityProvidersRequest, options?: RequestOptions): ApiPromise<SsoIdentityProviderDtoListDto, SsoIdentityProvider.GetIdentityProvidersError>`
- **Wire**: `GET /api/v1/sso-idps`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SsoIdentityProviderDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoIdentityProvider.GetIdentityProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoIdentityProvider.GetIdentityProvidersRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SsoIdentityProviderDtoListDto` | `ssoIdentityProviderDtoListDtoSchema` | `src/models/sso-identity-provider-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchIdentityProvider

- **Signature**: `patchIdentityProvider(request: SsoIdentityProvider.PatchIdentityProviderRequest, options?: RequestOptions): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.PatchIdentityProviderError>`
- **Wire**: `PATCH /api/v1/sso-idps/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SsoIdpsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoIdentityProvider.PatchIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoIdentityProvider.PatchIdentityProviderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `SsoIdentityProviderPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SsoIdentityProviderPatchDto` | `ssoIdentityProviderPatchDtoSchema` | `src/models/sso-identity-provider-patch-dto.ts` |
| `ApiV1SsoIdpsResponse` | `apiV1SsoIdpsResponseSchema` | `src/models/unions/api-v1-sso-idps-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postIdentityProvider

- **Signature**: `postIdentityProvider(request?: SsoIdentityProvider.PostIdentityProviderRequest, options?: RequestOptions): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.PostIdentityProviderError>`
- **Wire**: `POST /api/v1/sso-idps`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SsoIdpsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoIdentityProvider.PostIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoIdentityProvider.PostIdentityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SsoIdpsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SsoIdpsRequest` | `apiV1SsoIdpsRequestSchema` | `src/models/unions/api-v1-sso-idps-request.ts` |
| `ApiV1SsoIdpsResponse` | `apiV1SsoIdpsResponseSchema` | `src/models/unions/api-v1-sso-idps-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putIdentityProvider

- **Signature**: `putIdentityProvider(request?: SsoIdentityProvider.PutIdentityProviderRequest, options?: RequestOptions): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.PutIdentityProviderError>`
- **Wire**: `PUT /api/v1/sso-idps`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SsoIdpsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoIdentityProvider.PutIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoIdentityProvider.PutIdentityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SsoIdpsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SsoIdpsRequest` | `apiV1SsoIdpsRequestSchema` | `src/models/unions/api-v1-sso-idps-request.ts` |
| `ApiV1SsoIdpsResponse` | `apiV1SsoIdpsResponseSchema` | `src/models/unions/api-v1-sso-idps-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

