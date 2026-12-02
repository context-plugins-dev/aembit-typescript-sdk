<!-- Generated file — do not edit; regenerated with the SDK. -->

# IntegrationV2 — operations

Accessor: `client.integrationV2` · Source: `src/resources/integration-v2.ts` · 6 operations · Request and error types: namespace `IntegrationV2`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteIntegration2

- **Signature**: `deleteIntegration2(request: IntegrationV2.DeleteIntegration2Request, options?: RequestOptions): ApiPromise<undefined, IntegrationV2.DeleteIntegration2Error>`
- **Wire**: `DELETE /api/v2/integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationV2.DeleteIntegration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationV2.DeleteIntegration2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getIntegration2

- **Signature**: `getIntegration2(request: IntegrationV2.GetIntegration2Request, options?: RequestOptions): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.GetIntegration2Error>`
- **Wire**: `GET /api/v2/integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV2IntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationV2.GetIntegration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationV2.GetIntegration2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2IntegrationsResponse` | `apiV2IntegrationsResponseSchema` | `src/models/unions/api-v2-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getIntegrations2

- **Signature**: `getIntegrations2(request?: IntegrationV2.GetIntegrations2Request, options?: RequestOptions): ApiPromise<IntegrationV2DtoIntegrationListDto, IntegrationV2.GetIntegrations2Error>`
- **Wire**: `GET /api/v2/integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `IntegrationV2DtoIntegrationListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationV2.GetIntegrations2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationV2.GetIntegrations2Request` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationV2DtoIntegrationListDto` | `integrationV2DtoIntegrationListDtoSchema` | `src/models/integration-v2-dto-integration-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchIntegration2

- **Signature**: `patchIntegration2(request: IntegrationV2.PatchIntegration2Request, options?: RequestOptions): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.PatchIntegration2Error>`
- **Wire**: `PATCH /api/v2/integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2IntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationV2.PatchIntegration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationV2.PatchIntegration2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `IntegrationPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationPatchDto` | `integrationPatchDtoSchema` | `src/models/integration-patch-dto.ts` |
| `ApiV2IntegrationsResponse` | `apiV2IntegrationsResponseSchema` | `src/models/unions/api-v2-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postIntegration2

- **Signature**: `postIntegration2(request?: IntegrationV2.PostIntegration2Request, options?: RequestOptions): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.PostIntegration2Error>`
- **Wire**: `POST /api/v2/integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2IntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationV2.PostIntegration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationV2.PostIntegration2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ApiV2IntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2IntegrationsRequest` | `apiV2IntegrationsRequestSchema` | `src/models/unions/api-v2-integrations-request.ts` |
| `ApiV2IntegrationsResponse` | `apiV2IntegrationsResponseSchema` | `src/models/unions/api-v2-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putIntegration2

- **Signature**: `putIntegration2(request?: IntegrationV2.PutIntegration2Request, options?: RequestOptions): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.PutIntegration2Error>`
- **Wire**: `PUT /api/v2/integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2IntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `IntegrationV2.PutIntegration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationV2.PutIntegration2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ApiV2IntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2IntegrationsRequest` | `apiV2IntegrationsRequestSchema` | `src/models/unions/api-v2-integrations-request.ts` |
| `ApiV2IntegrationsResponse` | `apiV2IntegrationsResponseSchema` | `src/models/unions/api-v2-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

