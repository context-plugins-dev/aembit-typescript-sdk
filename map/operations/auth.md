<!-- Generated file — do not edit; regenerated with the SDK. -->

# Auth — operations

Accessor: `client.auth2` · Source: `src/resources/auth.ts` · 1 operation · Request and error types: namespace `Auth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### edgeApiAuth

- **Signature**: `edgeApiAuth(request?: Auth.EdgeApiAuthRequest, options?: RequestOptions): ApiPromise<TokenDto, Auth.EdgeApiAuthError>`
- **Wire**: `POST /edge/v1/auth`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TokenDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Auth.EdgeApiAuthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"genericResponseDto"` [400] `GenericResponseDto` · `"genericResponseDto2"` [401] `GenericResponseDto` · `"genericResponseDto3"` [429] `GenericResponseDto` · `"genericResponseDto4"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.EdgeApiAuthRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `AuthRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthRequest` | `authRequestSchema` | `src/models/auth-request.ts` |
| `TokenDto` | `tokenDtoSchema` | `src/models/token-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

