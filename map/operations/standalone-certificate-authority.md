<!-- Generated file — do not edit; regenerated with the SDK. -->

# StandaloneCertificateAuthority — operations

Accessor: `client.standaloneCertificateAuthority` · Source: `src/resources/standalone-certificate-authority.ts` · 6 operations · Request and error types: namespace `StandaloneCertificateAuthority`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteStandaloneCertificateAuthority

- **Signature**: `deleteStandaloneCertificateAuthority(request: StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise<undefined, StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError>`
- **Wire**: `DELETE /api/v1/certificate-authorities/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getStandaloneCertificateAuthorities

- **Signature**: `getStandaloneCertificateAuthorities(request?: StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesRequest, options?: RequestOptions): ApiPromise<StandaloneCertificateResponseDtoListDto, StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError>`
- **Wire**: `GET /api/v1/certificate-authorities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StandaloneCertificateResponseDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StandaloneCertificateResponseDtoListDto` | `standaloneCertificateResponseDtoListDtoSchema` | `src/models/standalone-certificate-response-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getStandaloneCertificateAuthority

- **Signature**: `getStandaloneCertificateAuthority(request: StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise<StandaloneCertificateResponseDto, StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError>`
- **Wire**: `GET /api/v1/certificate-authorities/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StandaloneCertificateResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StandaloneCertificateResponseDto` | `standaloneCertificateResponseDtoSchema` | `src/models/standalone-certificate-response-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchStandaloneCertificateAuthority

- **Signature**: `patchStandaloneCertificateAuthority(request: StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise<StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError>`
- **Wire**: `PATCH /api/v1/certificate-authorities/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StandaloneCertificateResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `StandaloneCertificatePatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StandaloneCertificatePatchDto` | `standaloneCertificatePatchDtoSchema` | `src/models/standalone-certificate-patch-dto.ts` |
| `StandaloneCertificateResponseDto` | `standaloneCertificateResponseDtoSchema` | `src/models/standalone-certificate-response-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postStandaloneCertificateAuthority

- **Signature**: `postStandaloneCertificateAuthority(request?: StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise<StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError>`
- **Wire**: `POST /api/v1/certificate-authorities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StandaloneCertificateResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StandaloneCertificateRequestDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StandaloneCertificateRequestDto` | `standaloneCertificateRequestDtoSchema` | `src/models/standalone-certificate-request-dto.ts` |
| `StandaloneCertificateResponseDto` | `standaloneCertificateResponseDtoSchema` | `src/models/standalone-certificate-response-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putStandaloneCertificateAuthority

- **Signature**: `putStandaloneCertificateAuthority(request?: StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise<StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError>`
- **Wire**: `PUT /api/v1/certificate-authorities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StandaloneCertificateResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StandaloneCertificateRequestDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StandaloneCertificateRequestDto` | `standaloneCertificateRequestDtoSchema` | `src/models/standalone-certificate-request-dto.ts` |
| `StandaloneCertificateResponseDto` | `standaloneCertificateResponseDtoSchema` | `src/models/standalone-certificate-response-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

