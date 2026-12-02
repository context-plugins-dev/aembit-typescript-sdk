<!-- Generated file — do not edit; regenerated with the SDK. -->

# StandaloneTlsDecrypt — operations

Accessor: `client.standaloneTlsDecrypt` · Source: `src/resources/standalone-tls-decrypt.ts` · 1 operation · Request types: namespace `StandaloneTlsDecrypt`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### standaloneRootCa

- **Signature**: `standaloneRootCa(request: StandaloneTlsDecrypt.StandaloneRootCaRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /api/v1/certificate-authorities/{id}/root-ca`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AembitError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `StandaloneTlsDecrypt.StandaloneRootCaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

