<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessPolicyV2 — operations

Accessor: `client.accessPolicyV2` · Source: `src/resources/access-policy-v2.ts` · 10 operations · Request and error types: namespace `AccessPolicyV2`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccessPolicyV2

- **Signature**: `deleteAccessPolicyV2(request: AccessPolicyV2.DeleteAccessPolicyV2Request, options?: RequestOptions): ApiPromise<undefined, AccessPolicyV2.DeleteAccessPolicyV2Error>`
- **Wire**: `DELETE /api/v2/access-policies/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.DeleteAccessPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.DeleteAccessPolicyV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPoliciesV2

- **Signature**: `getAccessPoliciesV2(request?: AccessPolicyV2.GetAccessPoliciesV2Request, options?: RequestOptions): ApiPromise<GetPolicyDtoListDto, AccessPolicyV2.GetAccessPoliciesV2Error>`
- **Wire**: `GET /api/v2/access-policies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.GetAccessPoliciesV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.GetAccessPoliciesV2Request` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | `"ModifiedAt desc"` |
| `groupBy` | `query` | `group-by` | `string` | no | — |
| `query` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyDtoListDto` | `getPolicyDtoListDtoSchema` | `src/models/get-policy-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPolicyByWorkloadsV2

- **Signature**: `getAccessPolicyByWorkloadsV2(request: AccessPolicyV2.GetAccessPolicyByWorkloadsV2Request, options?: RequestOptions): ApiPromise<GetPolicyDto, AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error>`
- **Wire**: `GET /api/v2/access-policies/getByWorkloadIds/{clientWorkloadId}/{serverWorkloadId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.GetAccessPolicyByWorkloadsV2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientWorkloadId` | `path` | `string` | yes |
| `serverWorkloadId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyDto` | `getPolicyDtoSchema` | `src/models/get-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPolicyCredentialMappingsV2

- **Signature**: `getAccessPolicyCredentialMappingsV2(request: AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Request, options?: RequestOptions): ApiPromise<PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error>`
- **Wire**: `GET /api/v2/access-policies/{id}/credential-mappings`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolicyNoteDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyNoteDtoListDto` | `policyNoteDtoListDtoSchema` | `src/models/policy-note-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPolicyNotesV2

- **Signature**: `getAccessPolicyNotesV2(request: AccessPolicyV2.GetAccessPolicyNotesV2Request, options?: RequestOptions): ApiPromise<PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyNotesV2Error>`
- **Wire**: `GET /api/v2/access-policies/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolicyNoteDtoListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.GetAccessPolicyNotesV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.GetAccessPolicyNotesV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyNoteDtoListDto` | `policyNoteDtoListDtoSchema` | `src/models/policy-note-dto-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPolicyV2

- **Signature**: `getAccessPolicyV2(request: AccessPolicyV2.GetAccessPolicyV2Request, options?: RequestOptions): ApiPromise<GetPolicyDto, AccessPolicyV2.GetAccessPolicyV2Error>`
- **Wire**: `GET /api/v2/access-policies/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.GetAccessPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.GetAccessPolicyV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyDto` | `getPolicyDtoSchema` | `src/models/get-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchAccessPolicyV2

- **Signature**: `patchAccessPolicyV2(request: AccessPolicyV2.PatchAccessPolicyV2Request, options?: RequestOptions): ApiPromise<CreatePolicyDto, AccessPolicyV2.PatchAccessPolicyV2Error>`
- **Wire**: `PATCH /api/v2/access-policies/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.PatchAccessPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.PatchAccessPolicyV2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `PatchPolicyV2Dto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PatchPolicyV2Dto` | `patchPolicyV2DtoSchema` | `src/models/patch-policy-v2-dto.ts` |
| `CreatePolicyDto` | `createPolicyDtoSchema` | `src/models/create-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAccessPolicyNoteV2

- **Signature**: `postAccessPolicyNoteV2(request: AccessPolicyV2.PostAccessPolicyNoteV2Request, options?: RequestOptions): ApiPromise<undefined, AccessPolicyV2.PostAccessPolicyNoteV2Error>`
- **Wire**: `POST /api/v2/access-policies/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.PostAccessPolicyNoteV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.PostAccessPolicyNoteV2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `PolicyNoteDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyNoteDto` | `policyNoteDtoSchema` | `src/models/policy-note-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAccessPolicyV2

- **Signature**: `postAccessPolicyV2(request?: AccessPolicyV2.PostAccessPolicyV2Request, options?: RequestOptions): ApiPromise<CreatePolicyDto, AccessPolicyV2.PostAccessPolicyV2Error>`
- **Wire**: `POST /api/v2/access-policies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.PostAccessPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.PostAccessPolicyV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreatePolicyDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePolicyDto` | `createPolicyDtoSchema` | `src/models/create-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putAccessPolicyV2

- **Signature**: `putAccessPolicyV2(request?: AccessPolicyV2.PutAccessPolicyV2Request, options?: RequestOptions): ApiPromise<CreatePolicyDto, AccessPolicyV2.PutAccessPolicyV2Error>`
- **Wire**: `PUT /api/v2/access-policies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyV2.PutAccessPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyV2.PutAccessPolicyV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreatePolicyDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePolicyDto` | `createPolicyDtoSchema` | `src/models/create-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

