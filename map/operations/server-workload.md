<!-- Generated file — do not edit; regenerated with the SDK. -->

# ServerWorkload — operations

Accessor: `client.serverWorkload` · Source: `src/resources/server-workload.ts` · 6 operations · Request and error types: namespace `ServerWorkload`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteServerWorkload

- **Signature**: `deleteServerWorkload(request: ServerWorkload.DeleteServerWorkloadRequest, options?: RequestOptions): ApiPromise<undefined, ServerWorkload.DeleteServerWorkloadError>`
- **Wire**: `DELETE /api/v1/server-workloads/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `ServerWorkload.DeleteServerWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerWorkload.DeleteServerWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getServerWorkload

- **Signature**: `getServerWorkload(request: ServerWorkload.GetServerWorkloadRequest, options?: RequestOptions): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.GetServerWorkloadError>`
- **Wire**: `GET /api/v1/server-workloads/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ServerWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ServerWorkload.GetServerWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerWorkload.GetServerWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServerWorkloadExternalDto` | `serverWorkloadExternalDtoSchema` | `src/models/server-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getServerWorkloads

- **Signature**: `getServerWorkloads(request?: ServerWorkload.GetServerWorkloadsRequest, options?: RequestOptions): ApiPromise<ServerWorkloadListDto, ServerWorkload.GetServerWorkloadsError>`
- **Wire**: `GET /api/v1/server-workloads`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ServerWorkloadListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ServerWorkload.GetServerWorkloadsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerWorkload.GetServerWorkloadsRequest` (6):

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
| `ServerWorkloadListDto` | `serverWorkloadListDtoSchema` | `src/models/server-workload-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchServerWorkload

- **Signature**: `patchServerWorkload(request: ServerWorkload.PatchServerWorkloadRequest, options?: RequestOptions): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.PatchServerWorkloadError>`
- **Wire**: `PATCH /api/v1/server-workloads/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ServerWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ServerWorkload.PatchServerWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerWorkload.PatchServerWorkloadRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `EntityPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityPatchDto` | `entityPatchDtoSchema` | `src/models/entity-patch-dto.ts` |
| `ServerWorkloadExternalDto` | `serverWorkloadExternalDtoSchema` | `src/models/server-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postServerWorkload

- **Signature**: `postServerWorkload(request?: ServerWorkload.PostServerWorkloadRequest, options?: RequestOptions): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.PostServerWorkloadError>`
- **Wire**: `POST /api/v1/server-workloads`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ServerWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ServerWorkload.PostServerWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerWorkload.PostServerWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ServerWorkloadExternalDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServerWorkloadExternalDto` | `serverWorkloadExternalDtoSchema` | `src/models/server-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putServerWorkload

- **Signature**: `putServerWorkload(request?: ServerWorkload.PutServerWorkloadRequest, options?: RequestOptions): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.PutServerWorkloadError>`
- **Wire**: `PUT /api/v1/server-workloads`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ServerWorkloadExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ServerWorkload.PutServerWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerWorkload.PutServerWorkloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ServerWorkloadExternalDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServerWorkloadExternalDto` | `serverWorkloadExternalDtoSchema` | `src/models/server-workload-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

