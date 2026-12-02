<!-- Generated file — do not edit; regenerated with the SDK. -->

# CredentialProviderIntegration — operations

Accessor: `client.credentialProviderIntegration` · Source: `src/resources/credential-provider-integration.ts` · 7 operations · Request and error types: namespace `CredentialProviderIntegration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCredentialProviderIntegration

- **Signature**: `deleteCredentialProviderIntegration(request: CredentialProviderIntegration.DeleteCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise<undefined, CredentialProviderIntegration.DeleteCredentialProviderIntegrationError>`
- **Wire**: `DELETE /api/v1/credential-integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderIntegration.DeleteCredentialProviderIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderIntegration.DeleteCredentialProviderIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviderIntegration

- **Signature**: `getCredentialProviderIntegration(request: CredentialProviderIntegration.GetCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise<ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.GetCredentialProviderIntegrationError>`
- **Wire**: `GET /api/v1/credential-integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1CredentialIntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderIntegration.GetCredentialProviderIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderIntegration.GetCredentialProviderIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CredentialIntegrationsResponse` | `apiV1CredentialIntegrationsResponseSchema` | `src/models/unions/api-v1-credential-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviderIntegrationList

- **Signature**: `getCredentialProviderIntegrationList(request: CredentialProviderIntegration.GetCredentialProviderIntegrationListRequest, options?: RequestOptions): ApiPromise<GuidStringKeyValuePairDto[], CredentialProviderIntegration.GetCredentialProviderIntegrationListError>`
- **Wire**: `GET /api/v1/credential-integrations/list/{type}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GuidStringKeyValuePairDto[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderIntegration.GetCredentialProviderIntegrationListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderIntegration.GetCredentialProviderIntegrationListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `type` | `path` | `CredentialProviderIntegrationType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderIntegrationType` | `credentialProviderIntegrationTypeSchema` | `src/models/credential-provider-integration-type.ts` |
| `GuidStringKeyValuePairDto` | `guidStringKeyValuePairDtoSchema` | `src/models/guid-string-key-value-pair-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getCredentialProviderIntegrations

- **Signature**: `getCredentialProviderIntegrations(request?: CredentialProviderIntegration.GetCredentialProviderIntegrationsRequest, options?: RequestOptions): ApiPromise<ListCredentialProviderIntegrationDtoListDto, CredentialProviderIntegration.GetCredentialProviderIntegrationsError>`
- **Wire**: `GET /api/v1/credential-integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCredentialProviderIntegrationDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderIntegration.GetCredentialProviderIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderIntegration.GetCredentialProviderIntegrationsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCredentialProviderIntegrationDtoListDto` | `listCredentialProviderIntegrationDtoListDtoSchema` | `src/models/list-credential-provider-integration-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchCredentialProviderIntegration

- **Signature**: `patchCredentialProviderIntegration(request: CredentialProviderIntegration.PatchCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise<ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PatchCredentialProviderIntegrationError>`
- **Wire**: `PATCH /api/v1/credential-integrations/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CredentialIntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderIntegration.PatchCredentialProviderIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderIntegration.PatchCredentialProviderIntegrationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CredentialProviderIntegrationPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialProviderIntegrationPatchDto` | `credentialProviderIntegrationPatchDtoSchema` | `src/models/credential-provider-integration-patch-dto.ts` |
| `ApiV1CredentialIntegrationsResponse` | `apiV1CredentialIntegrationsResponseSchema` | `src/models/unions/api-v1-credential-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postCredentialProviderIntegration

- **Signature**: `postCredentialProviderIntegration(request?: CredentialProviderIntegration.PostCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise<ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PostCredentialProviderIntegrationError>`
- **Wire**: `POST /api/v1/credential-integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CredentialIntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderIntegration.PostCredentialProviderIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderIntegration.PostCredentialProviderIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1CredentialIntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CredentialIntegrationsRequest` | `apiV1CredentialIntegrationsRequestSchema` | `src/models/unions/api-v1-credential-integrations-request.ts` |
| `ApiV1CredentialIntegrationsResponse` | `apiV1CredentialIntegrationsResponseSchema` | `src/models/unions/api-v1-credential-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putCredentialProviderIntegration

- **Signature**: `putCredentialProviderIntegration(request?: CredentialProviderIntegration.PutCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise<ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PutCredentialProviderIntegrationError>`
- **Wire**: `PUT /api/v1/credential-integrations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CredentialIntegrationsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `CredentialProviderIntegration.PutCredentialProviderIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CredentialProviderIntegration.PutCredentialProviderIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1CredentialIntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CredentialIntegrationsRequest` | `apiV1CredentialIntegrationsRequestSchema` | `src/models/unions/api-v1-credential-integrations-request.ts` |
| `ApiV1CredentialIntegrationsResponse` | `apiV1CredentialIntegrationsResponseSchema` | `src/models/unions/api-v1-credential-integrations-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

