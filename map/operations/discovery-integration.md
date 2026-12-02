<!-- Generated file — do not edit; regenerated with the SDK. -->

# DiscoveryIntegration — operations

Accessor: `client.discoveryIntegration` · Source: `src/resources/discovery-integration.ts` · 6 operations · Request and error types: namespace `DiscoveryIntegration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDiscoveryIntegration

- **Signature**: `deleteDiscoveryIntegration(request: DiscoveryIntegration.DeleteDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise<undefined, DiscoveryIntegration.DeleteDiscoveryIntegrationError>`
- **Wire**: `DELETE /api/v1/discovery-integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `DiscoveryIntegration.DeleteDiscoveryIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DiscoveryIntegration.DeleteDiscoveryIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getDiscoveryIntegration

- **Signature**: `getDiscoveryIntegration(request: DiscoveryIntegration.GetDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.GetDiscoveryIntegrationError>`
- **Wire**: `GET /api/v1/discovery-integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DiscoveryIntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `DiscoveryIntegration.GetDiscoveryIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DiscoveryIntegration.GetDiscoveryIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DiscoveryIntegrationDto` | `discoveryIntegrationDtoSchema` | `src/models/discovery-integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getDiscoveryIntegrations

- **Signature**: `getDiscoveryIntegrations(request?: DiscoveryIntegration.GetDiscoveryIntegrationsRequest, options?: RequestOptions): ApiPromise<DiscoveryIntegrationListDto, DiscoveryIntegration.GetDiscoveryIntegrationsError>`
- **Wire**: `GET /api/v1/discovery-integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DiscoveryIntegrationListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `DiscoveryIntegration.GetDiscoveryIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DiscoveryIntegration.GetDiscoveryIntegrationsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DiscoveryIntegrationListDto` | `discoveryIntegrationListDtoSchema` | `src/models/discovery-integration-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchDiscoveryIntegration

- **Signature**: `patchDiscoveryIntegration(request: DiscoveryIntegration.PatchDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.PatchDiscoveryIntegrationError>`
- **Wire**: `PATCH /api/v1/discovery-integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DiscoveryIntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `DiscoveryIntegration.PatchDiscoveryIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DiscoveryIntegration.PatchDiscoveryIntegrationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `DiscoveryIntegrationPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DiscoveryIntegrationPatchDto` | `discoveryIntegrationPatchDtoSchema` | `src/models/discovery-integration-patch-dto.ts` |
| `DiscoveryIntegrationDto` | `discoveryIntegrationDtoSchema` | `src/models/discovery-integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postDiscoveryIntegration

- **Signature**: `postDiscoveryIntegration(request?: DiscoveryIntegration.PostDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.PostDiscoveryIntegrationError>`
- **Wire**: `POST /api/v1/discovery-integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DiscoveryIntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `DiscoveryIntegration.PostDiscoveryIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DiscoveryIntegration.PostDiscoveryIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DiscoveryIntegrationDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DiscoveryIntegrationDto` | `discoveryIntegrationDtoSchema` | `src/models/discovery-integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putDiscoveryIntegration

- **Signature**: `putDiscoveryIntegration(request?: DiscoveryIntegration.PutDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.PutDiscoveryIntegrationError>`
- **Wire**: `PUT /api/v1/discovery-integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DiscoveryIntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `DiscoveryIntegration.PutDiscoveryIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DiscoveryIntegration.PutDiscoveryIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DiscoveryIntegrationDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DiscoveryIntegrationDto` | `discoveryIntegrationDtoSchema` | `src/models/discovery-integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

