<!-- Generated file — do not edit; regenerated with the SDK. -->

# User — operations

Accessor: `client.user` · Source: `src/resources/user.ts` · 7 operations · Request and error types: namespace `User`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteUser

- **Signature**: `deleteUser(request: User.DeleteUserRequest, options?: RequestOptions): ApiPromise<undefined, User.DeleteUserError>`
- **Wire**: `DELETE /api/v1/users/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `User.DeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.DeleteUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getUser

- **Signature**: `getUser(request: User.GetUserRequest, options?: RequestOptions): ApiPromise<UserDto, User.GetUserError>`
- **Wire**: `GET /api/v1/users/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UserDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `User.GetUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.GetUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserDto` | `userDtoSchema` | `src/models/user-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getUsers

- **Signature**: `getUsers(request?: User.GetUsersRequest, options?: RequestOptions): ApiPromise<UserListDto, User.GetUsersError>`
- **Wire**: `GET /api/v1/users`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UserListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `User.GetUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.GetUsersRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserListDto` | `userListDtoSchema` | `src/models/user-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchUser

- **Signature**: `patchUser(request: User.PatchUserRequest, options?: RequestOptions): ApiPromise<UserDto, User.PatchUserError>`
- **Wire**: `PATCH /api/v1/users/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UserDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `User.PatchUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.PatchUserRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `UserPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserPatchDto` | `userPatchDtoSchema` | `src/models/user-patch-dto.ts` |
| `UserDto` | `userDtoSchema` | `src/models/user-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postUser

- **Signature**: `postUser(request?: User.PostUserRequest, options?: RequestOptions): ApiPromise<UserDto, User.PostUserError>`
- **Wire**: `POST /api/v1/users`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UserDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `User.PostUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.PostUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UserDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserDto` | `userDtoSchema` | `src/models/user-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postUserUnlock

- **Signature**: `postUserUnlock(request: User.PostUserUnlockRequest, options?: RequestOptions): ApiPromise<GenericResponseDto, User.PostUserUnlockError>`
- **Wire**: `POST /api/v1/users/{id}/unlock`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenericResponseDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `User.PostUserUnlockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.PostUserUnlockRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putUser

- **Signature**: `putUser(request: User.PutUserRequest, options?: RequestOptions): ApiPromise<UserDto, User.PutUserError>`
- **Wire**: `PUT /api/v1/users/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UserDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `User.PutUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.PutUserRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `UserDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserDto` | `userDtoSchema` | `src/models/user-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

