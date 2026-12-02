<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrustProviderSecret — operations

Accessor: `client.trustProviderSecret` · Source: `src/resources/trust-provider-secret.ts` · 4 operations · Request and error types: namespace `TrustProviderSecret`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteTrustProviderSecret

- **Signature**: `deleteTrustProviderSecret(request: TrustProviderSecret.DeleteTrustProviderSecretRequest, options?: RequestOptions): ApiPromise<undefined, TrustProviderSecret.DeleteTrustProviderSecretError>`
- **Wire**: `DELETE /api/v1/trust-providers/{tpId}/secrets/{secretId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProviderSecret.DeleteTrustProviderSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProviderSecret.DeleteTrustProviderSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tpId` | `path` | — | `string` | yes |
| `secretId` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getTrustProviderSecret

- **Signature**: `getTrustProviderSecret(request: TrustProviderSecret.GetTrustProviderSecretRequest, options?: RequestOptions): ApiPromise<TrustProviderDto, TrustProviderSecret.GetTrustProviderSecretError>`
- **Wire**: `GET /api/v1/trust-providers/{tpId}/secrets/{secretId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrustProviderDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProviderSecret.GetTrustProviderSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProviderSecret.GetTrustProviderSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tpId` | `path` | — | `string` | yes |
| `secretId` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderDto` | `trustProviderDtoSchema` | `src/models/trust-provider-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getTrustProvidersSecrets

- **Signature**: `getTrustProvidersSecrets(request: TrustProviderSecret.GetTrustProvidersSecretsRequest, options?: RequestOptions): ApiPromise<TrustProviderSecretDtoListDto, TrustProviderSecret.GetTrustProvidersSecretsError>`
- **Wire**: `GET /api/v1/trust-providers/{tpId}/secrets`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrustProviderSecretDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProviderSecret.GetTrustProvidersSecretsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProviderSecret.GetTrustProvidersSecretsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `tpId` | `path` | — | `string` | yes | — |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderSecretDtoListDto` | `trustProviderSecretDtoListDtoSchema` | `src/models/trust-provider-secret-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postTrustProviderSecret

- **Signature**: `postTrustProviderSecret(request: TrustProviderSecret.PostTrustProviderSecretRequest, options?: RequestOptions): ApiPromise<TrustProviderSecretDto, TrustProviderSecret.PostTrustProviderSecretError>`
- **Wire**: `POST /api/v1/trust-providers/{tpId}/secrets`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustProviderSecretDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `TrustProviderSecret.PostTrustProviderSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustProviderSecret.PostTrustProviderSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tpId` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `TrustProviderSecretSlimDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustProviderSecretSlimDto` | `trustProviderSecretSlimDtoSchema` | `src/models/trust-provider-secret-slim-dto.ts` |
| `TrustProviderSecretDto` | `trustProviderSecretDtoSchema` | `src/models/trust-provider-secret-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

