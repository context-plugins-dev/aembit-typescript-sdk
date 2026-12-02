<!-- Generated file — do not edit; regenerated with the SDK. -->

# WorkloadEvent — operations

Accessor: `client.workloadEvent` · Source: `src/resources/workload-event.ts` · 2 operations · Request and error types: namespace `WorkloadEvent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getWorkloadEvent

- **Signature**: `getWorkloadEvent(request: WorkloadEvent.GetWorkloadEventRequest, options?: RequestOptions): ApiPromise<EventDto, WorkloadEvent.GetWorkloadEventError>`
- **Wire**: `GET /api/v1/workload-events/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `WorkloadEvent.GetWorkloadEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEvent.GetWorkloadEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventDto` | `eventDtoSchema` | `src/models/event-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getWorkloadEvents

- **Signature**: `getWorkloadEvents(request?: WorkloadEvent.GetWorkloadEventsRequest, options?: RequestOptions): ApiPromise<EventListDto, WorkloadEvent.GetWorkloadEventsError>`
- **Wire**: `GET /api/v1/workload-events`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `WorkloadEvent.GetWorkloadEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEvent.GetWorkloadEventsRequest` (14):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `order` | `query` | — | `string` | no | — |
| `search` | `query` | — | `string` | no | — |
| `spanLastMinutes` | `query` | `span-last-minutes` | `number` | no | `0` |
| `spanLastHours` | `query` | `span-last-hours` | `number` | no | `24` |
| `startDate` | `query` | `start-date` | `Date` (date-time) | no | — |
| `endDate` | `query` | `end-date` | `Date` (date-time) | no | — |
| `applicationProtocol` | `query` | `application-protocol` | `string` | no | — |
| `severity` | `query` | — | `string` | no | — |
| `sourceWorkload` | `query` | `source-workload` | `string[]` | no | — |
| `targetWorkload` | `query` | `target-workload` | `string[]` | no | — |
| `userId` | `query` | `user-id` | `string` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventListDto` | `eventListDtoSchema` | `src/models/event-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

