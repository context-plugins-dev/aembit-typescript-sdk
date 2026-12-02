<!-- Generated file — do not edit; regenerated with the SDK. -->

# Role — operations

Accessor: `client.role` · Source: `src/resources/role.ts` · 6 operations · Request and error types: namespace `Role`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRole

- **Signature**: `deleteRole(request: Role.DeleteRoleRequest, options?: RequestOptions): ApiPromise<undefined, Role.DeleteRoleError>`
- **Wire**: `DELETE /api/v1/roles/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `Role.DeleteRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.DeleteRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getRole

- **Signature**: `getRole(request: Role.GetRoleRequest, options?: RequestOptions): ApiPromise<RoleDto, Role.GetRoleError>`
- **Wire**: `GET /api/v1/roles/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RoleDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Role.GetRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.GetRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleDto` | `roleDtoSchema` | `src/models/role-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getRoles

- **Signature**: `getRoles(request?: Role.GetRolesRequest, options?: RequestOptions): ApiPromise<RoleListDto, Role.GetRolesError>`
- **Wire**: `GET /api/v1/roles`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RoleListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Role.GetRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.GetRolesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleListDto` | `roleListDtoSchema` | `src/models/role-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchRole

- **Signature**: `patchRole(request: Role.PatchRoleRequest, options?: RequestOptions): ApiPromise<undefined, Role.PatchRoleError>`
- **Wire**: `PATCH /api/v1/roles/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `Role.PatchRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.PatchRoleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `RolePatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RolePatchDto` | `rolePatchDtoSchema` | `src/models/role-patch-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postRole

- **Signature**: `postRole(request?: Role.PostRoleRequest, options?: RequestOptions): ApiPromise<RoleDto, Role.PostRoleError>`
- **Wire**: `POST /api/v1/roles`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RoleDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Role.PostRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.PostRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RoleDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleDto` | `roleDtoSchema` | `src/models/role-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putRole

- **Signature**: `putRole(request?: Role.PutRoleRequest, options?: RequestOptions): ApiPromise<RoleDto, Role.PutRoleError>`
- **Wire**: `PUT /api/v1/roles`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RoleDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Role.PutRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Role.PutRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RoleDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleDto` | `roleDtoSchema` | `src/models/role-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

