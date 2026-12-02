<!-- Generated file — do not edit; regenerated with the SDK. -->

# MfaSignOnPolicy — operations

Accessor: `client.mfaSignOnPolicy` · Source: `src/resources/mfa-sign-on-policy.ts` · 1 operation · Request and error types: namespace `MfaSignOnPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### putMfaSignonPolicy

- **Signature**: `putMfaSignonPolicy(request?: MfaSignOnPolicy.PutMfaSignonPolicyRequest, options?: RequestOptions): ApiPromise<MfaSignInPolicyDto, MfaSignOnPolicy.PutMfaSignonPolicyError>`
- **Wire**: `PUT /api/v1/signin-policies/mfa`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MfaSignInPolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `MfaSignOnPolicy.PutMfaSignonPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [403] `GenericResponseDto` · `"genericResponseDto2"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MfaSignOnPolicy.PutMfaSignonPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MfaSignInPolicyDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MfaSignInPolicyDto` | `mfaSignInPolicyDtoSchema` | `src/models/mfa-sign-in-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

