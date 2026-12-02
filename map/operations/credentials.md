<!-- Generated file — do not edit; regenerated with the SDK. -->

# Credentials — operations

Accessor: `client.credentials` · Source: `src/resources/credentials.ts` · 1 operation · Request and error types: namespace `Credentials`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### edgeApiGetCredentials

- **Signature**: `edgeApiGetCredentials(request?: Credentials.EdgeApiGetCredentialsRequest, options?: RequestOptions): ApiPromise<CredentialsResponse, Credentials.EdgeApiGetCredentialsError>`
- **Wire**: `POST /edge/v1/credentials`
- **Auth**: `edgeApiAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CredentialsResponse`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Credentials.EdgeApiGetCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"genericResponseDto"` [400] `GenericResponseDto` · `"genericResponseDto2"` [401] `GenericResponseDto` · `"genericResponseDto3"` [403] `GenericResponseDto` · `"credentialsResponse"` [404] `CredentialsResponse` · `"genericResponseDto4"` [429] `GenericResponseDto` · `"genericResponseDto5"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Credentials.EdgeApiGetCredentialsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAembitResourceSet` | `header` | `X-Aembit-ResourceSet` | `string` | no |
| `body` | `body` | — | `CredentialsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CredentialsRequest` | `credentialsRequestSchema` | `src/models/credentials-request.ts` |
| `CredentialsResponse` | `credentialsResponseSchema` | `src/models/credentials-response.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

