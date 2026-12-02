<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessAuthorizationEvent — operations

Accessor: `client.accessAuthorizationEvent` · Source: `src/resources/access-authorization-event.ts` · 2 operations · Request and error types: namespace `AccessAuthorizationEvent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAccessAuthorizationEvent

- **Signature**: `getAccessAuthorizationEvent(request: AccessAuthorizationEvent.GetAccessAuthorizationEventRequest, options?: RequestOptions): ApiPromise<AuthorizationEventDto, AccessAuthorizationEvent.GetAccessAuthorizationEventError>`
- **Wire**: `GET /api/v1/authorization-events/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuthorizationEventDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessAuthorizationEvent.GetAccessAuthorizationEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessAuthorizationEvent.GetAccessAuthorizationEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizationEventDto` | `authorizationEventDtoSchema` | `src/models/authorization-event-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAccessAuthorizationEvents

- **Signature**: `getAccessAuthorizationEvents(request?: AccessAuthorizationEvent.GetAccessAuthorizationEventsRequest, options?: RequestOptions): ApiPromise<AuthorizationEventListDto, AccessAuthorizationEvent.GetAccessAuthorizationEventsError>`
- **Wire**: `GET /api/v1/authorization-events`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuthorizationEventListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AccessAuthorizationEvent.GetAccessAuthorizationEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessAuthorizationEvent.GetAccessAuthorizationEventsRequest` (11):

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
| `severity` | `query` | — | `string` | no | — |
| `eventType` | `query` | `event-type` | `string` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizationEventListDto` | `authorizationEventListDtoSchema` | `src/models/authorization-event-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

