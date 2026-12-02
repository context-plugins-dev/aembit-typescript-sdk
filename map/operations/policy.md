<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policy — operations

Accessor: `client.policy` · Source: `src/resources/policy.ts` · 2 operations · Request and error types: namespace `Policy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getComplianceSettings2

- **Signature**: `getComplianceSettings2(options?: RequestOptions): ApiPromise<SettingDto[], Policy.GetComplianceSettings2Error>`
- **Wire**: `GET /api/v1/compliance-settings`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SettingDto[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AembitError` with `kind: "api"`, an instance of `Policy.GetComplianceSettings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `SettingDto` | `settingDtoSchema` | `src/models/setting-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### updateComplianceSetting2

- **Signature**: `updateComplianceSetting2(request?: Policy.UpdateComplianceSetting2Request, options?: RequestOptions): ApiPromise<SettingDto, Policy.UpdateComplianceSetting2Error>`
- **Wire**: `PUT /api/v1/compliance-settings`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SettingDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Policy.UpdateComplianceSetting2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.UpdateComplianceSetting2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SettingDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SettingDto` | `settingDtoSchema` | `src/models/setting-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

