<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourceSet — operations

Accessor: `client.resourceSet` · Source: `src/resources/resource-set.ts` · 6 operations · Request and error types: namespace `ResourceSet`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteResourceSetIntegration

- **Signature**: `deleteResourceSetIntegration(request: ResourceSet.DeleteResourceSetIntegrationRequest, options?: RequestOptions): ApiPromise<undefined, ResourceSet.DeleteResourceSetIntegrationError>`
- **Wire**: `DELETE /api/v1/resource-sets/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `ResourceSet.DeleteResourceSetIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceSet.DeleteResourceSetIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getResourceSet

- **Signature**: `getResourceSet(request: ResourceSet.GetResourceSetRequest, options?: RequestOptions): ApiPromise<ResourceSetDto, ResourceSet.GetResourceSetError>`
- **Wire**: `GET /api/v1/resource-sets/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ResourceSetDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ResourceSet.GetResourceSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceSet.GetResourceSetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceSetDto` | `resourceSetDtoSchema` | `src/models/resource-set-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getResourceSets

- **Signature**: `getResourceSets(request?: ResourceSet.GetResourceSetsRequest, options?: RequestOptions): ApiPromise<ResourceSetDtoListDto, ResourceSet.GetResourceSetsError>`
- **Wire**: `GET /api/v1/resource-sets`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ResourceSetDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ResourceSet.GetResourceSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceSet.GetResourceSetsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceSetDtoListDto` | `resourceSetDtoListDtoSchema` | `src/models/resource-set-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchResourceSet

- **Signature**: `patchResourceSet(request: ResourceSet.PatchResourceSetRequest, options?: RequestOptions): ApiPromise<ResourceSetDto, ResourceSet.PatchResourceSetError>`
- **Wire**: `PATCH /api/v1/resource-sets/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResourceSetDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ResourceSet.PatchResourceSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceSet.PatchResourceSetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ResourceSetPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceSetPatchDto` | `resourceSetPatchDtoSchema` | `src/models/resource-set-patch-dto.ts` |
| `ResourceSetDto` | `resourceSetDtoSchema` | `src/models/resource-set-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postResourceSet

- **Signature**: `postResourceSet(request?: ResourceSet.PostResourceSetRequest, options?: RequestOptions): ApiPromise<ResourceSetDto, ResourceSet.PostResourceSetError>`
- **Wire**: `POST /api/v1/resource-sets`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResourceSetDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ResourceSet.PostResourceSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceSet.PostResourceSetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResourceSetDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceSetDto` | `resourceSetDtoSchema` | `src/models/resource-set-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putResourceSet

- **Signature**: `putResourceSet(request?: ResourceSet.PutResourceSetRequest, options?: RequestOptions): ApiPromise<ResourceSetDto, ResourceSet.PutResourceSetError>`
- **Wire**: `PUT /api/v1/resource-sets`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResourceSetDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `ResourceSet.PutResourceSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceSet.PutResourceSetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResourceSetDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceSetDto` | `resourceSetDtoSchema` | `src/models/resource-set-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

