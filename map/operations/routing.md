<!-- Generated file — do not edit; regenerated with the SDK. -->

# Routing — operations

Accessor: `client.routing` · Source: `src/resources/routing.ts` · 5 operations · Request and error types: namespace `Routing`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRouting

- **Signature**: `getRouting(request: Routing.GetRoutingRequest, options?: RequestOptions): ApiPromise<RoutingDto, Routing.GetRoutingError>`
- **Wire**: `GET /api/v1/routings/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RoutingDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Routing.GetRoutingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routing.GetRoutingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingDto` | `routingDtoSchema` | `src/models/routing-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getRoutings

- **Signature**: `getRoutings(request?: Routing.GetRoutingsRequest, options?: RequestOptions): ApiPromise<RoutingDtoListDto, Routing.GetRoutingsError>`
- **Wire**: `GET /api/v1/routings`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RoutingDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Routing.GetRoutingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routing.GetRoutingsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingDtoListDto` | `routingDtoListDtoSchema` | `src/models/routing-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchRouting

- **Signature**: `patchRouting(request: Routing.PatchRoutingRequest, options?: RequestOptions): ApiPromise<RoutingDto, Routing.PatchRoutingError>`
- **Wire**: `PATCH /api/v1/routings/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RoutingDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Routing.PatchRoutingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routing.PatchRoutingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `RoutingPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingPatchDto` | `routingPatchDtoSchema` | `src/models/routing-patch-dto.ts` |
| `RoutingDto` | `routingDtoSchema` | `src/models/routing-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postRouting

- **Signature**: `postRouting(request?: Routing.PostRoutingRequest, options?: RequestOptions): ApiPromise<RoutingDto, Routing.PostRoutingError>`
- **Wire**: `POST /api/v1/routings`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RoutingDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Routing.PostRoutingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error403"` [403] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routing.PostRoutingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RoutingDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingDto` | `routingDtoSchema` | `src/models/routing-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putRouting

- **Signature**: `putRouting(request?: Routing.PutRoutingRequest, options?: RequestOptions): ApiPromise<RoutingDto, Routing.PutRoutingError>`
- **Wire**: `PUT /api/v1/routings`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RoutingDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Routing.PutRoutingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routing.PutRoutingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RoutingDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingDto` | `routingDtoSchema` | `src/models/routing-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

