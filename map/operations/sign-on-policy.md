<!-- Generated file — do not edit; regenerated with the SDK. -->

# SignOnPolicy — operations

Accessor: `client.signOnPolicy` · Source: `src/resources/sign-on-policy.ts` · 1 operation · Request and error types: namespace `SignOnPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSignonPolicy

- **Signature**: `getSignonPolicy(options?: RequestOptions): ApiPromise<GetSignInPolicyDto, SignOnPolicy.GetSignonPolicyError>`
- **Wire**: `GET /api/v1/signin-policies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSignInPolicyDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `SignOnPolicy.GetSignonPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSignInPolicyDto` | `getSignInPolicyDtoSchema` | `src/models/get-sign-in-policy-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

