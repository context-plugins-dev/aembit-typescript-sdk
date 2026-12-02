<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClientWorkload — operations

Accessor: `client.clientWorkload` · Source: `src/resources/client-workload.ts` · 7 operations · Request and error types: namespace `ClientWorkload`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteClientWorkload

- **Signature**: `deleteClientWorkload(request: ClientWorkload.DeleteClientWorkloadRequest, options?: RequestOptions): ApiPromise<undefined, ClientWorkload.DeleteClientWorkloadError>`
- **Wire**: `DELETE /api/v1/client-workloads/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `ClientWorkload.DeleteClientWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientWorkload.DeleteClientWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getClientIdentifiers

- **Signature**: `getClientIdentifiers(options?: RequestOptions): ApiPromise<ClientIdentifierExternalDto[], ClientWorkload.GetClientIdentifiersError>`
- **Wire**: `GET /api/v1/client-workloads/identifiers`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClientIdentifierExternalDto[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AembitError` with `kind: "api"`, an instance of `ClientWorkload.GetClientIdentifiersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientIdentifierExternalDto` | `clientIdentifierExternalDtoSchema` | `src/models/client-identifier-external-dto.ts` |

### getClientWorkload

- **Signature**: `getClientWorkload(request: ClientWorkload.GetClientWorkloadRequest, options?: RequestOptions): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.GetClientWorkloadError>`
- **Wire**: `GET /api/v1/client-workloads/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClientWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ClientWorkload.GetClientWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientWorkload.GetClientWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientWorkloadExternalDto` | `clientWorkloadExternalDtoSchema` | `src/models/client-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getClientWorkloads

- **Signature**: `getClientWorkloads(request?: ClientWorkload.GetClientWorkloadsRequest, options?: RequestOptions): ApiPromise<ClientWorkloadListDto, ClientWorkload.GetClientWorkloadsError>`
- **Wire**: `GET /api/v1/client-workloads`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClientWorkloadListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ClientWorkload.GetClientWorkloadsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientWorkload.GetClientWorkloadsRequest` (6):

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
| `ClientWorkloadListDto` | `clientWorkloadListDtoSchema` | `src/models/client-workload-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchClientWorkload

- **Signature**: `patchClientWorkload(request: ClientWorkload.PatchClientWorkloadRequest, options?: RequestOptions): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.PatchClientWorkloadError>`
- **Wire**: `PATCH /api/v1/client-workloads/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ClientWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ClientWorkload.PatchClientWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientWorkload.PatchClientWorkloadRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ClientWorkloadPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientWorkloadPatchDto` | `clientWorkloadPatchDtoSchema` | `src/models/client-workload-patch-dto.ts` |
| `ClientWorkloadExternalDto` | `clientWorkloadExternalDtoSchema` | `src/models/client-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postClientWorkload

- **Signature**: `postClientWorkload(request?: ClientWorkload.PostClientWorkloadRequest, options?: RequestOptions): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.PostClientWorkloadError>`
- **Wire**: `POST /api/v1/client-workloads`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ClientWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ClientWorkload.PostClientWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientWorkload.PostClientWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ClientWorkloadExternalDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientWorkloadExternalDto` | `clientWorkloadExternalDtoSchema` | `src/models/client-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putClientWorkload

- **Signature**: `putClientWorkload(request?: ClientWorkload.PutClientWorkloadRequest, options?: RequestOptions): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.PutClientWorkloadError>`
- **Wire**: `PUT /api/v1/client-workloads`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ClientWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ClientWorkload.PutClientWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientWorkload.PutClientWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ClientWorkloadExternalDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientWorkloadExternalDto` | `clientWorkloadExternalDtoSchema` | `src/models/client-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

