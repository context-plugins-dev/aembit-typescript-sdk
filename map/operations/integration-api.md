<!-- Generated file — do not edit; regenerated with the SDK. -->

# IntegrationApi — operations

Accessor: `client.integrationApi` · Source: `src/resources/integration-api.ts` · 6 operations · Request and error types: namespace `IntegrationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteIntegration

- **Signature**: `deleteIntegration(request: IntegrationApi.DeleteIntegrationRequest, options?: RequestOptions): ApiPromise<undefined, IntegrationApi.DeleteIntegrationError>`
- **Wire**: `DELETE /api/v1/integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationApi.DeleteIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationApi.DeleteIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getIntegration

- **Signature**: `getIntegration(request: IntegrationApi.GetIntegrationRequest, options?: RequestOptions): ApiPromise<IntegrationDto, IntegrationApi.GetIntegrationError>`
- **Wire**: `GET /api/v1/integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `IntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationApi.GetIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationApi.GetIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationDto` | `integrationDtoSchema` | `src/models/integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getIntegrations

- **Signature**: `getIntegrations(request?: IntegrationApi.GetIntegrationsRequest, options?: RequestOptions): ApiPromise<IntegrationDtoIntegrationListDto, IntegrationApi.GetIntegrationsError>`
- **Wire**: `GET /api/v1/integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `IntegrationDtoIntegrationListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationApi.GetIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationApi.GetIntegrationsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationDtoIntegrationListDto` | `integrationDtoIntegrationListDtoSchema` | `src/models/integration-dto-integration-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchIntegration

- **Signature**: `patchIntegration(request: IntegrationApi.PatchIntegrationRequest, options?: RequestOptions): ApiPromise<IntegrationDto, IntegrationApi.PatchIntegrationError>`
- **Wire**: `PATCH /api/v1/integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `IntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationApi.PatchIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationApi.PatchIntegrationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `IntegrationPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationPatchDto` | `integrationPatchDtoSchema` | `src/models/integration-patch-dto.ts` |
| `IntegrationDto` | `integrationDtoSchema` | `src/models/integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postIntegration

- **Signature**: `postIntegration(request?: IntegrationApi.PostIntegrationRequest, options?: RequestOptions): ApiPromise<IntegrationDto, IntegrationApi.PostIntegrationError>`
- **Wire**: `POST /api/v1/integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `IntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationApi.PostIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationApi.PostIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `IntegrationDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationDto` | `integrationDtoSchema` | `src/models/integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putIntegration

- **Signature**: `putIntegration(request?: IntegrationApi.PutIntegrationRequest, options?: RequestOptions): ApiPromise<IntegrationDto, IntegrationApi.PutIntegrationError>`
- **Wire**: `PUT /api/v1/integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `IntegrationDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationApi.PutIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationApi.PutIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `IntegrationDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationDto` | `integrationDtoSchema` | `src/models/integration-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

