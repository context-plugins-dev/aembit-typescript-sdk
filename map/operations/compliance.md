<!-- Generated file — do not edit; regenerated with the SDK. -->

# Compliance — operations

Accessor: `client.compliance` · Source: `src/resources/compliance.ts` · 2 operations · Request and error types: namespace `Compliance`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aembit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getComplianceSettings

- **Signature**: `getComplianceSettings(options?: RequestOptions): ApiPromise<SettingDto[], Compliance.GetComplianceSettingsError>`
- **Wire**: `GET /api/v1/compliance-settings`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SettingDto[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AembitError` with `kind: "api"`, an instance of `Compliance.GetComplianceSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `SettingDto` | `settingDtoSchema` | `src/models/setting-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

### updateComplianceSetting

- **Signature**: `updateComplianceSetting(request?: Compliance.UpdateComplianceSettingRequest, options?: RequestOptions): ApiPromise<SettingDto, Compliance.UpdateComplianceSettingError>`
- **Wire**: `PUT /api/v1/compliance-settings`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SettingDto`
- **Error**: `AembitError` with `kind: "api"`, an instance of `Compliance.UpdateComplianceSettingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"genericResponseDto"` [500] `GenericResponseDto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Compliance.UpdateComplianceSettingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SettingDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SettingDto` | `settingDtoSchema` | `src/models/setting-dto.ts` |
| `GenericResponseDto` | `genericResponseDtoSchema` | `src/models/generic-response-dto.ts` |

