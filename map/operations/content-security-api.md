<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContentSecurityApi — operations

Accessor: `client.contentSecurityApi` · Source: `src/resources/content-security-api.ts` · 6 operations · Request and error types: namespace `ContentSecurityApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteContentSecurity

- **Signature**: `deleteContentSecurity(request: ContentSecurityApi.DeleteContentSecurityRequest, options?: RequestOptions): ApiPromise<undefined, ContentSecurityApi.DeleteContentSecurityError>`
- **Wire**: `DELETE /api/v1/content-security/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `ContentSecurityApi.DeleteContentSecurityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContentSecurityApi.DeleteContentSecurityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getContentSecurity

- **Signature**: `getContentSecurity(request: ContentSecurityApi.GetContentSecurityRequest, options?: RequestOptions): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.GetContentSecurityError>`
- **Wire**: `GET /api/v1/content-security/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1ContentSecurityResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ContentSecurityApi.GetContentSecurityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContentSecurityApi.GetContentSecurityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1ContentSecurityResponse` | `apiV1ContentSecurityResponseSchema` | `src/models/unions/api-v1-content-security-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getContentSecurityList

- **Signature**: `getContentSecurityList(request?: ContentSecurityApi.GetContentSecurityListRequest, options?: RequestOptions): ApiPromise<ContentSecurityDtoListDto, ContentSecurityApi.GetContentSecurityListError>`
- **Wire**: `GET /api/v1/content-security`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContentSecurityDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ContentSecurityApi.GetContentSecurityListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContentSecurityApi.GetContentSecurityListRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentSecurityDtoListDto` | `contentSecurityDtoListDtoSchema` | `src/models/content-security-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchContentSecurity

- **Signature**: `patchContentSecurity(request: ContentSecurityApi.PatchContentSecurityRequest, options?: RequestOptions): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.PatchContentSecurityError>`
- **Wire**: `PATCH /api/v1/content-security/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ContentSecurityResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ContentSecurityApi.PatchContentSecurityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContentSecurityApi.PatchContentSecurityRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ContentSecurityPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentSecurityPatchDto` | `contentSecurityPatchDtoSchema` | `src/models/content-security-patch-dto.ts` |
| `ApiV1ContentSecurityResponse` | `apiV1ContentSecurityResponseSchema` | `src/models/unions/api-v1-content-security-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postContentSecurity

- **Signature**: `postContentSecurity(request?: ContentSecurityApi.PostContentSecurityRequest, options?: RequestOptions): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.PostContentSecurityError>`
- **Wire**: `POST /api/v1/content-security`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ContentSecurityResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ContentSecurityApi.PostContentSecurityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContentSecurityApi.PostContentSecurityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1ContentSecurityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1ContentSecurityRequest` | `apiV1ContentSecurityRequestSchema` | `src/models/unions/api-v1-content-security-request.ts` |
| `ApiV1ContentSecurityResponse` | `apiV1ContentSecurityResponseSchema` | `src/models/unions/api-v1-content-security-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putContentSecurity

- **Signature**: `putContentSecurity(request?: ContentSecurityApi.PutContentSecurityRequest, options?: RequestOptions): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.PutContentSecurityError>`
- **Wire**: `PUT /api/v1/content-security`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ContentSecurityResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ContentSecurityApi.PutContentSecurityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContentSecurityApi.PutContentSecurityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1ContentSecurityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1ContentSecurityRequest` | `apiV1ContentSecurityRequestSchema` | `src/models/unions/api-v1-content-security-request.ts` |
| `ApiV1ContentSecurityResponse` | `apiV1ContentSecurityResponseSchema` | `src/models/unions/api-v1-content-security-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

