<!-- Generated file — do not edit; regenerated with the SDK. -->

# AgentController — operations

Accessor: `client.agentController` · Source: `src/resources/agent-controller.ts` · 7 operations · Request and error types: namespace `AgentController`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAgentController

- **Signature**: `deleteAgentController(request: AgentController.DeleteAgentControllerRequest, options?: RequestOptions): ApiPromise<undefined, AgentController.DeleteAgentControllerError>`
- **Wire**: `DELETE /api/v1/agent-controllers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `AgentController.DeleteAgentControllerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentController.DeleteAgentControllerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAgentController

- **Signature**: `getAgentController(request: AgentController.GetAgentControllerRequest, options?: RequestOptions): ApiPromise<AgentControllerDto, AgentController.GetAgentControllerError>`
- **Wire**: `GET /api/v1/agent-controllers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AgentControllerDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AgentController.GetAgentControllerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentController.GetAgentControllerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentControllerDto` | `agentControllerDtoSchema` | `src/models/agent-controller-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAgentControllers

- **Signature**: `getAgentControllers(request?: AgentController.GetAgentControllersRequest, options?: RequestOptions): ApiPromise<AgentControllerListDto, AgentController.GetAgentControllersError>`
- **Wire**: `GET /api/v1/agent-controllers`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AgentControllerListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AgentController.GetAgentControllersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentController.GetAgentControllersRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |
| `groupBy` | `query` | `group-by` | `string` | no | — |
| `checkTlsType` | `query` | `check-tls-type` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentControllerListDto` | `agentControllerListDtoSchema` | `src/models/agent-controller-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchAgentController

- **Signature**: `patchAgentController(request: AgentController.PatchAgentControllerRequest, options?: RequestOptions): ApiPromise<AgentControllerDto, AgentController.PatchAgentControllerError>`
- **Wire**: `PATCH /api/v1/agent-controllers/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentControllerDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AgentController.PatchAgentControllerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentController.PatchAgentControllerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AgentControllerPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentControllerPatchDto` | `agentControllerPatchDtoSchema` | `src/models/agent-controller-patch-dto.ts` |
| `AgentControllerDto` | `agentControllerDtoSchema` | `src/models/agent-controller-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAgentController

- **Signature**: `postAgentController(request?: AgentController.PostAgentControllerRequest, options?: RequestOptions): ApiPromise<AgentControllerDto, AgentController.PostAgentControllerError>`
- **Wire**: `POST /api/v1/agent-controllers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentControllerDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AgentController.PostAgentControllerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentController.PostAgentControllerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentControllerDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentControllerDto` | `agentControllerDtoSchema` | `src/models/agent-controller-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postAgentControllerDeviceCode

- **Signature**: `postAgentControllerDeviceCode(request: AgentController.PostAgentControllerDeviceCodeRequest, options?: RequestOptions): ApiPromise<AgentControllerDeviceCodeDto, AgentController.PostAgentControllerDeviceCodeError>`
- **Wire**: `POST /api/v1/agent-controllers/{agentControllerExternalId}/device-code`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentControllerDeviceCodeDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AgentController.PostAgentControllerDeviceCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentController.PostAgentControllerDeviceCodeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentControllerExternalId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentControllerDeviceCodeDto` | `agentControllerDeviceCodeDtoSchema` | `src/models/agent-controller-device-code-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putAgentController

- **Signature**: `putAgentController(request?: AgentController.PutAgentControllerRequest, options?: RequestOptions): ApiPromise<AgentControllerDto, AgentController.PutAgentControllerError>`
- **Wire**: `PUT /api/v1/agent-controllers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentControllerDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AgentController.PutAgentControllerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentController.PutAgentControllerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentControllerDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentControllerDto` | `agentControllerDtoSchema` | `src/models/agent-controller-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

