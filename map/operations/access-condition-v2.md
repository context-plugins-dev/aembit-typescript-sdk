<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessConditionV2 — operations

Accessor: `client.accessConditionV2` · Source: `src/resources/access-condition-v2.ts` · 6 operations · Request and error types: namespace `AccessConditionV2`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccessCondition2

- **Signature**: `deleteAccessCondition2(request: AccessConditionV2.DeleteAccessCondition2Request, options?: RequestOptions): ApiPromise<undefined, AccessConditionV2.DeleteAccessCondition2Error>`
- **Wire**: `DELETE /api/v2/access-conditions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionV2.DeleteAccessCondition2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionV2.DeleteAccessCondition2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessCondition2

- **Signature**: `getAccessCondition2(request: AccessConditionV2.GetAccessCondition2Request, options?: RequestOptions): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.GetAccessCondition2Error>`
- **Wire**: `GET /api/v2/access-conditions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV2AccessConditionsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionV2.GetAccessCondition2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionV2.GetAccessCondition2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2AccessConditionsResponse` | `apiV2AccessConditionsResponseSchema` | `src/models/unions/api-v2-access-conditions-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessConditions2

- **Signature**: `getAccessConditions2(request?: AccessConditionV2.GetAccessConditions2Request, options?: RequestOptions): ApiPromise<AccessConditionV2DtoAccessConditionListDto, AccessConditionV2.GetAccessConditions2Error>`
- **Wire**: `GET /api/v2/access-conditions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccessConditionV2DtoAccessConditionListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionV2.GetAccessConditions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionV2.GetAccessConditions2Request` (6):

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
| `AccessConditionV2DtoAccessConditionListDto` | `accessConditionV2DtoAccessConditionListDtoSchema` | `src/models/access-condition-v2-dto-access-condition-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchAccessCondition2

- **Signature**: `patchAccessCondition2(request: AccessConditionV2.PatchAccessCondition2Request, options?: RequestOptions): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.PatchAccessCondition2Error>`
- **Wire**: `PATCH /api/v2/access-conditions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2AccessConditionsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionV2.PatchAccessCondition2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionV2.PatchAccessCondition2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `AccessConditionPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessConditionPatchDto` | `accessConditionPatchDtoSchema` | `src/models/access-condition-patch-dto.ts` |
| `ApiV2AccessConditionsResponse` | `apiV2AccessConditionsResponseSchema` | `src/models/unions/api-v2-access-conditions-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAccessCondition2

- **Signature**: `postAccessCondition2(request?: AccessConditionV2.PostAccessCondition2Request, options?: RequestOptions): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.PostAccessCondition2Error>`
- **Wire**: `POST /api/v2/access-conditions`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2AccessConditionsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionV2.PostAccessCondition2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionV2.PostAccessCondition2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ApiV2AccessConditionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2AccessConditionsRequest` | `apiV2AccessConditionsRequestSchema` | `src/models/unions/api-v2-access-conditions-request.ts` |
| `ApiV2AccessConditionsResponse` | `apiV2AccessConditionsResponseSchema` | `src/models/unions/api-v2-access-conditions-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putAccessCondition2

- **Signature**: `putAccessCondition2(request?: AccessConditionV2.PutAccessCondition2Request, options?: RequestOptions): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.PutAccessCondition2Error>`
- **Wire**: `PUT /api/v2/access-conditions`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2AccessConditionsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionV2.PutAccessCondition2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionV2.PutAccessCondition2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `ApiV2AccessConditionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2AccessConditionsRequest` | `apiV2AccessConditionsRequestSchema` | `src/models/unions/api-v2-access-conditions-request.ts` |
| `ApiV2AccessConditionsResponse` | `apiV2AccessConditionsResponseSchema` | `src/models/unions/api-v2-access-conditions-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

