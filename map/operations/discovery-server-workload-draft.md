<!-- Generated file — do not edit; regenerated with the SDK. -->

# DiscoveryServerWorkloadDraft — operations

Accessor: `client.discoveryServerWorkloadDraft` · Source: `src/resources/discovery-server-workload-draft.ts` · 1 operation · Request types: namespace `DiscoveryServerWorkloadDraft`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiAlphaServerWorkloadDraftsById

- **Signature**: `getApiAlphaServerWorkloadDraftsById(request: DiscoveryServerWorkloadDraft.GetApiAlphaServerWorkloadDraftsByIdRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /api/alpha/server-workload-drafts/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DiscoveryServerWorkloadDraft.GetApiAlphaServerWorkloadDraftsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

