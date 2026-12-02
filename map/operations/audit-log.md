<!-- Generated file — do not edit; regenerated with the SDK. -->

# AuditLog — operations

Accessor: `client.auditLog` · Source: `src/resources/audit-log.ts` · 2 operations · Request and error types: namespace `AuditLog`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAuditLog

- **Signature**: `getAuditLog(request: AuditLog.GetAuditLogRequest, options?: RequestOptions): ApiPromise<AuditLogDto, AuditLog.GetAuditLogError>`
- **Wire**: `GET /api/v1/audit-logs/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuditLogDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AuditLog.GetAuditLogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuditLog.GetAuditLogRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditLogDto` | `auditLogDtoSchema` | `src/models/audit-log-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### getAuditLogs

- **Signature**: `getAuditLogs(request?: AuditLog.GetAuditLogsRequest, options?: RequestOptions): ApiPromise<AuditLogListDto, AuditLog.GetAuditLogsError>`
- **Wire**: `GET /api/v1/audit-logs`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuditLogListDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `AuditLog.GetAuditLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuditLog.GetAuditLogsRequest` (11):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per-page` | `number` | no | `100` |
| `order` | `query` | — | `string` | no | — |
| `search` | `query` | — | `string` | no | — |
| `spanLastMinutes` | `query` | `span-last-minutes` | `number` | no | `0` |
| `spanLastDays` | `query` | `span-last-days` | `number` | no | `30` |
| `startDate` | `query` | `start-date` | `Date` (date-time) | no | — |
| `endDate` | `query` | `end-date` | `Date` (date-time) | no | — |
| `category` | `query` | — | `string` | no | — |
| `severity` | `query` | — | `string` | no | — |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditLogListDto` | `auditLogListDtoSchema` | `src/models/audit-log-list-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

