<!-- Generated file — do not edit; regenerated with the SDK. -->

# SsoSignOnPolicy — operations

Accessor: `client.ssoSignOnPolicy` · Source: `src/resources/sso-sign-on-policy.ts` · 1 operation · Request and error types: namespace `SsoSignOnPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### putSsoSignonPolicy

- **Signature**: `putSsoSignonPolicy(request?: SsoSignOnPolicy.PutSsoSignonPolicyRequest, options?: RequestOptions): ApiPromise<SsoSignInPolicyDto, SsoSignOnPolicy.PutSsoSignonPolicyError>`
- **Wire**: `PUT /api/v1/signin-policies/sso`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SsoSignInPolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SsoSignOnPolicy.PutSsoSignonPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SsoSignOnPolicy.PutSsoSignonPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SsoSignInPolicyDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SsoSignInPolicyDto` | `ssoSignInPolicyDtoSchema` | `src/models/sso-sign-in-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

