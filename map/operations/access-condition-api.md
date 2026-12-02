<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessConditionApi — operations

Accessor: `client.accessConditionApi` · Source: `src/resources/access-condition-api.ts` · 6 operations · Request and error types: namespace `AccessConditionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccessCondition

- **Signature**: `deleteAccessCondition(request: AccessConditionApi.DeleteAccessConditionRequest, options?: RequestOptions): ApiPromise<undefined, AccessConditionApi.DeleteAccessConditionError>`
- **Wire**: `DELETE /api/v1/access-conditions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionApi.DeleteAccessConditionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionApi.DeleteAccessConditionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessCondition

- **Signature**: `getAccessCondition(request: AccessConditionApi.GetAccessConditionRequest, options?: RequestOptions): ApiPromise<AccessConditionDto, AccessConditionApi.GetAccessConditionError>`
- **Wire**: `GET /api/v1/access-conditions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccessConditionDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionApi.GetAccessConditionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionApi.GetAccessConditionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessConditionDto` | `accessConditionDtoSchema` | `src/models/access-condition-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessConditions

- **Signature**: `getAccessConditions(request?: AccessConditionApi.GetAccessConditionsRequest, options?: RequestOptions): ApiPromise<AccessConditionDtoAccessConditionListDto, AccessConditionApi.GetAccessConditionsError>`
- **Wire**: `GET /api/v1/access-conditions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccessConditionDtoAccessConditionListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionApi.GetAccessConditionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionApi.GetAccessConditionsRequest` (6):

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
| `AccessConditionDtoAccessConditionListDto` | `accessConditionDtoAccessConditionListDtoSchema` | `src/models/access-condition-dto-access-condition-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchAccessCondition

- **Signature**: `patchAccessCondition(request: AccessConditionApi.PatchAccessConditionRequest, options?: RequestOptions): ApiPromise<AccessConditionDto, AccessConditionApi.PatchAccessConditionError>`
- **Wire**: `PATCH /api/v1/access-conditions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccessConditionDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionApi.PatchAccessConditionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionApi.PatchAccessConditionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `AccessConditionPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessConditionPatchDto` | `accessConditionPatchDtoSchema` | `src/models/access-condition-patch-dto.ts` |
| `AccessConditionDto` | `accessConditionDtoSchema` | `src/models/access-condition-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAccessCondition

- **Signature**: `postAccessCondition(request?: AccessConditionApi.PostAccessConditionRequest, options?: RequestOptions): ApiPromise<AccessConditionDto, AccessConditionApi.PostAccessConditionError>`
- **Wire**: `POST /api/v1/access-conditions`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccessConditionDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionApi.PostAccessConditionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionApi.PostAccessConditionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `AccessConditionDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessConditionDto` | `accessConditionDtoSchema` | `src/models/access-condition-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putAccessCondition

- **Signature**: `putAccessCondition(request?: AccessConditionApi.PutAccessConditionRequest, options?: RequestOptions): ApiPromise<AccessConditionDto, AccessConditionApi.PutAccessConditionError>`
- **Wire**: `PUT /api/v1/access-conditions`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccessConditionDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessConditionApi.PutAccessConditionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessConditionApi.PutAccessConditionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `AccessConditionDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessConditionDto` | `accessConditionDtoSchema` | `src/models/access-condition-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

