<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessPolicyDeprecated — operations

Accessor: `client.accessPolicyDeprecated` · Source: `src/resources/access-policy-deprecated.ts` · 8 operations · Request and error types: namespace `AccessPolicyDeprecated`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccessPolicy

- **Signature**: `deleteAccessPolicy(request: AccessPolicyDeprecated.DeleteAccessPolicyRequest, options?: RequestOptions): ApiPromise<undefined, AccessPolicyDeprecated.DeleteAccessPolicyError>`
- **Wire**: `DELETE /api/v1/access-policies/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.DeleteAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.DeleteAccessPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPolicies

- **Signature**: `getAccessPolicies(request?: AccessPolicyDeprecated.GetAccessPoliciesRequest, options?: RequestOptions): ApiPromise<PolicyListDto, AccessPolicyDeprecated.GetAccessPoliciesError>`
- **Wire**: `GET /api/v1/access-policies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolicyListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.GetAccessPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.GetAccessPoliciesRequest` (6):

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
| `PolicyListDto` | `policyListDtoSchema` | `src/models/policy-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPolicy

- **Signature**: `getAccessPolicy(request: AccessPolicyDeprecated.GetAccessPolicyRequest, options?: RequestOptions): ApiPromise<PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyError>`
- **Wire**: `GET /api/v1/access-policies/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolicyExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.GetAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.GetAccessPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyExternalDto` | `policyExternalDtoSchema` | `src/models/policy-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessPolicyByWorkloads

- **Signature**: `getAccessPolicyByWorkloads(request: AccessPolicyDeprecated.GetAccessPolicyByWorkloadsRequest, options?: RequestOptions): ApiPromise<PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError>`
- **Wire**: `GET /api/v1/access-policies/getByWorkloadIds/{clientWorkloadId}/{serverWorkloadId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolicyExternalDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.GetAccessPolicyByWorkloadsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clientWorkloadId` | `path` | — | `string` | yes |
| `serverWorkloadId` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyExternalDto` | `policyExternalDtoSchema` | `src/models/policy-external-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchAccessPolicy

- **Signature**: `patchAccessPolicy(request: AccessPolicyDeprecated.PatchAccessPolicyRequest, options?: RequestOptions): ApiPromise<PolicyDto, AccessPolicyDeprecated.PatchAccessPolicyError>`
- **Wire**: `PATCH /api/v1/access-policies/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.PatchAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.PatchAccessPolicyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `PolicyPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyPatchDto` | `policyPatchDtoSchema` | `src/models/policy-patch-dto.ts` |
| `PolicyDto` | `policyDtoSchema` | `src/models/policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAccessPolicy

- **Signature**: `postAccessPolicy(request?: AccessPolicyDeprecated.PostAccessPolicyRequest, options?: RequestOptions): ApiPromise<PolicyDto, AccessPolicyDeprecated.PostAccessPolicyError>`
- **Wire**: `POST /api/v1/access-policies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.PostAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.PostAccessPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `PolicyDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyDto` | `policyDtoSchema` | `src/models/policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAccessPolicyNote

- **Signature**: `postAccessPolicyNote(request: AccessPolicyDeprecated.PostAccessPolicyNoteRequest, options?: RequestOptions): ApiPromise<undefined, AccessPolicyDeprecated.PostAccessPolicyNoteError>`
- **Wire**: `POST /api/v1/access-policies/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.PostAccessPolicyNoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.PostAccessPolicyNoteRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `PolicyNoteDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyNoteDto` | `policyNoteDtoSchema` | `src/models/policy-note-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putAccessPolicy

- **Signature**: `putAccessPolicy(request?: AccessPolicyDeprecated.PutAccessPolicyRequest, options?: RequestOptions): ApiPromise<PolicyDto, AccessPolicyDeprecated.PutAccessPolicyError>`
- **Wire**: `PUT /api/v1/access-policies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessPolicyDeprecated.PutAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicyDeprecated.PutAccessPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `PolicyDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyDto` | `policyDtoSchema` | `src/models/policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

