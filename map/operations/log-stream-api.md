<!-- Generated file — do not edit; regenerated with the SDK. -->

# LogStreamApi — operations

Accessor: `client.logStreamApi` · Source: `src/resources/log-stream-api.ts` · 6 operations · Request and error types: namespace `LogStreamApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteLogStream

- **Signature**: `deleteLogStream(request: LogStreamApi.DeleteLogStreamRequest, options?: RequestOptions): ApiPromise<undefined, LogStreamApi.DeleteLogStreamError>`
- **Wire**: `DELETE /api/v1/log-streams/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"`, an instance of `LogStreamApi.DeleteLogStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.DeleteLogStreamRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getLogStream

- **Signature**: `getLogStream(request: LogStreamApi.GetLogStreamRequest, options?: RequestOptions): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.GetLogStreamError>`
- **Wire**: `GET /api/v1/log-streams/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LogStreamsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `LogStreamApi.GetLogStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.GetLogStreamRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1LogStreamsResponse` | `apiV1LogStreamsResponseSchema` | `src/models/unions/api-v1-log-streams-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getLogStreams

- **Signature**: `getLogStreams(request?: LogStreamApi.GetLogStreamsRequest, options?: RequestOptions): ApiPromise<LogStreamListDto, LogStreamApi.GetLogStreamsError>`
- **Wire**: `GET /api/v1/log-streams`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LogStreamListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `LogStreamApi.GetLogStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.GetLogStreamsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `filter` | `query` | — | `string` | no | — |
| `order` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `LogStreamListDto` | `logStreamListDtoSchema` | `src/models/log-stream-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### patchLogStream

- **Signature**: `patchLogStream(request: LogStreamApi.PatchLogStreamRequest, options?: RequestOptions): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.PatchLogStreamError>`
- **Wire**: `PATCH /api/v1/log-streams/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1LogStreamsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `LogStreamApi.PatchLogStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.PatchLogStreamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `LogStreamPatchDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LogStreamPatchDto` | `logStreamPatchDtoSchema` | `src/models/log-stream-patch-dto.ts` |
| `ApiV1LogStreamsResponse` | `apiV1LogStreamsResponseSchema` | `src/models/unions/api-v1-log-streams-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### postLogStream

- **Signature**: `postLogStream(request?: LogStreamApi.PostLogStreamRequest, options?: RequestOptions): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.PostLogStreamError>`
- **Wire**: `POST /api/v1/log-streams`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1LogStreamsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `LogStreamApi.PostLogStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.PostLogStreamRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1LogStreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1LogStreamsRequest` | `apiV1LogStreamsRequestSchema` | `src/models/unions/api-v1-log-streams-request.ts` |
| `ApiV1LogStreamsResponse` | `apiV1LogStreamsResponseSchema` | `src/models/unions/api-v1-log-streams-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### putLogStream

- **Signature**: `putLogStream(request?: LogStreamApi.PutLogStreamRequest, options?: RequestOptions): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.PutLogStreamError>`
- **Wire**: `PUT /api/v1/log-streams`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1LogStreamsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `LogStreamApi.PutLogStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.PutLogStreamRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1LogStreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1LogStreamsRequest` | `apiV1LogStreamsRequestSchema` | `src/models/unions/api-v1-log-streams-request.ts` |
| `ApiV1LogStreamsResponse` | `apiV1LogStreamsResponseSchema` | `src/models/unions/api-v1-log-streams-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

