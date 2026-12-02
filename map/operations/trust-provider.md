<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrustProvider — operations

Accessor: `client.trustProvider` · Source: `src/resources/trust-provider.ts` · 6 operations · Request and error types: namespace `TrustProvider`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteTrustProvider

- **Signature**: `deleteTrustProvider(request: TrustProvider.DeleteTrustProviderRequest, options?: RequestOptions): ApiPromise<undefined, TrustProvider.DeleteTrustProviderError>`
- **Wire**: `DELETE /api/v1/trust-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProvider.DeleteTrustProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProvider.DeleteTrustProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getTrustProvider

- **Signature**: `getTrustProvider(request: TrustProvider.GetTrustProviderRequest, options?: RequestOptions): ApiPromise<TrustProviderDto, TrustProvider.GetTrustProviderError>`
- **Wire**: `GET /api/v1/trust-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrustProviderDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProvider.GetTrustProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProvider.GetTrustProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderDto` | `trustProviderDtoSchema` | `src/models/trust-provider-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getTrustProviders

- **Signature**: `getTrustProviders(request?: TrustProvider.GetTrustProvidersRequest, options?: RequestOptions): ApiPromise<TrustProviderListDto, TrustProvider.GetTrustProvidersError>`
- **Wire**: `GET /api/v1/trust-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrustProviderListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProvider.GetTrustProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProvider.GetTrustProvidersRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |
| `active` | `query` | — | `boolean` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderListDto` | `trustProviderListDtoSchema` | `src/models/trust-provider-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchTrustProvider

- **Signature**: `patchTrustProvider(request: TrustProvider.PatchTrustProviderRequest, options?: RequestOptions): ApiPromise<TrustProviderDto, TrustProvider.PatchTrustProviderError>`
- **Wire**: `PATCH /api/v1/trust-providers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustProviderDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProvider.PatchTrustProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProvider.PatchTrustProviderRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `TrustProviderPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderPatchDto` | `trustProviderPatchDtoSchema` | `src/models/trust-provider-patch-dto.ts` |
| `TrustProviderDto` | `trustProviderDtoSchema` | `src/models/trust-provider-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postTrustProvider

- **Signature**: `postTrustProvider(request?: TrustProvider.PostTrustProviderRequest, options?: RequestOptions): ApiPromise<TrustProviderDto, TrustProvider.PostTrustProviderError>`
- **Wire**: `POST /api/v1/trust-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustProviderDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProvider.PostTrustProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProvider.PostTrustProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `TrustProviderDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderDto` | `trustProviderDtoSchema` | `src/models/trust-provider-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putTrustProvider

- **Signature**: `putTrustProvider(request?: TrustProvider.PutTrustProviderRequest, options?: RequestOptions): ApiPromise<TrustProviderDto, TrustProvider.PutTrustProviderError>`
- **Wire**: `PUT /api/v1/trust-providers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustProviderDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProvider.PutTrustProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProvider.PutTrustProviderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `TrustProviderDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderDto` | `trustProviderDtoSchema` | `src/models/trust-provider-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

