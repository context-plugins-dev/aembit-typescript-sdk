# Reference

> Source: [AembitClient](src/client.ts)

## AccessAuthorizationEvent

> Source: [AccessAuthorizationEvent](src/resources/access-authorization-event.ts)

<details>
<summary><code>getAccessAuthorizationEvent(request: AccessAuthorizationEvent.GetAccessAuthorizationEventRequest, options?: RequestOptions): ApiPromise&lt;AuthorizationEventDto, AccessAuthorizationEvent.GetAccessAuthorizationEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get an Access Authorization Event identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessAuthorizationEvent.getAccessAuthorizationEvent({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AuthorizationEventDto
} catch (err) {
  // TODO: Handle 'err' of type AccessAuthorizationEvent.GetAccessAuthorizationEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessAuthorizationEvent
  .getAccessAuthorizationEvent({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorizationEventDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Authorization Event |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessAuthorizationEvent.getAccessAuthorizationEvent(request)`

- **OnSuccess**: <code>[AuthorizationEventDto](src/models/authorization-event-dto.ts)</code>
- **OnError**: throws <code>[AccessAuthorizationEvent.GetAccessAuthorizationEventError](src/resources/access-authorization-event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessAuthorizationEvent.getAccessAuthorizationEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorizationEventDto, AccessAuthorizationEvent.GetAccessAuthorizationEventError&gt;</code>, with `result.value` of type <code>[AuthorizationEventDto](src/models/authorization-event-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessAuthorizationEvents(request?: AccessAuthorizationEvent.GetAccessAuthorizationEventsRequest, options?: RequestOptions): ApiPromise&lt;AuthorizationEventListDto, AccessAuthorizationEvent.GetAccessAuthorizationEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Access Authorization Events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessAuthorizationEvent.getAccessAuthorizationEvents();
  // TODO: Handle 'response' of type AuthorizationEventListDto
} catch (err) {
  // TODO: Handle 'err' of type AccessAuthorizationEvent.GetAccessAuthorizationEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessAuthorizationEvent.getAccessAuthorizationEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorizationEventListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>order?</code> | <code>string</code> | - |
| <code>search?</code> | <code>string</code> | - |
| <code>spanLastMinutes?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>spanLastHours?</code> | <code>number</code> | -<br>**Default**: 24 |
| <code>startDate?</code> | <code>Date</code> (date-time) | - |
| <code>endDate?</code> | <code>Date</code> (date-time) | - |
| <code>severity?</code> | <code>string</code> | - |
| <code>eventType?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessAuthorizationEvent.getAccessAuthorizationEvents(request)`

- **OnSuccess**: <code>[AuthorizationEventListDto](src/models/authorization-event-list-dto.ts)</code>
- **OnError**: throws <code>[AccessAuthorizationEvent.GetAccessAuthorizationEventsError](src/resources/access-authorization-event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessAuthorizationEvent.getAccessAuthorizationEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorizationEventListDto, AccessAuthorizationEvent.GetAccessAuthorizationEventsError&gt;</code>, with `result.value` of type <code>[AuthorizationEventListDto](src/models/authorization-event-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AccessConditionApi

> Source: [AccessConditionApi](src/resources/access-condition-api.ts)

<details>
<summary><code>deleteAccessCondition(request: AccessConditionApi.DeleteAccessConditionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AccessConditionApi.DeleteAccessConditionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a specific Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessConditionApi.deleteAccessCondition({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionApi.DeleteAccessConditionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionApi
  .deleteAccessCondition({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Condition |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionApi.deleteAccessCondition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessConditionApi.DeleteAccessConditionError](src/resources/access-condition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionApi.deleteAccessCondition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessConditionApi.DeleteAccessConditionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessCondition(request: AccessConditionApi.GetAccessConditionRequest, options?: RequestOptions): ApiPromise&lt;AccessConditionDto, AccessConditionApi.GetAccessConditionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionApi.getAccessCondition({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AccessConditionDto
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionApi.GetAccessConditionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionApi
  .getAccessCondition({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessConditionDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Condition |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionApi.getAccessCondition(request)`

- **OnSuccess**: <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: throws <code>[AccessConditionApi.GetAccessConditionError](src/resources/access-condition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionApi.getAccessCondition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessConditionDto, AccessConditionApi.GetAccessConditionError&gt;</code>, with `result.value` of type <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessConditions(request?: AccessConditionApi.GetAccessConditionsRequest, options?: RequestOptions): ApiPromise&lt;AccessConditionDtoAccessConditionListDto, AccessConditionApi.GetAccessConditionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a page of Aembit Access Conditions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionApi.getAccessConditions();
  // TODO: Handle 'response' of type AccessConditionDtoAccessConditionListDto
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionApi.GetAccessConditionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionApi.getAccessConditions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessConditionDtoAccessConditionListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionApi.getAccessConditions(request)`

- **OnSuccess**: <code>[AccessConditionDtoAccessConditionListDto](src/models/access-condition-dto-access-condition-list-dto.ts)</code>
- **OnError**: throws <code>[AccessConditionApi.GetAccessConditionsError](src/resources/access-condition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionApi.getAccessConditions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessConditionDtoAccessConditionListDto, AccessConditionApi.GetAccessConditionsError&gt;</code>, with `result.value` of type <code>[AccessConditionDtoAccessConditionListDto](src/models/access-condition-dto-access-condition-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAccessCondition(request: AccessConditionApi.PatchAccessConditionRequest, options?: RequestOptions): ApiPromise&lt;AccessConditionDto, AccessConditionApi.PatchAccessConditionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a specific Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionApi.patchAccessCondition({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AccessConditionDto
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionApi.PatchAccessConditionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionApi
  .patchAccessCondition({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessConditionDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Condition |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[AccessConditionPatchDto](src/models/access-condition-patch-dto.ts)</code> | AccessConditionPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionApi.patchAccessCondition(request)`

- **OnSuccess**: <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: throws <code>[AccessConditionApi.PatchAccessConditionError](src/resources/access-condition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionApi.patchAccessCondition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessConditionDto, AccessConditionApi.PatchAccessConditionError&gt;</code>, with `result.value` of type <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAccessCondition(request?: AccessConditionApi.PostAccessConditionRequest, options?: RequestOptions): ApiPromise&lt;AccessConditionDto, AccessConditionApi.PostAccessConditionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Aembit Access Condition which can then be associated with an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionApi.postAccessCondition();
  // TODO: Handle 'response' of type AccessConditionDto
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionApi.PostAccessConditionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionApi.postAccessCondition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessConditionDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code> | AccessConditionDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionApi.postAccessCondition(request)`

- **OnSuccess**: <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: throws <code>[AccessConditionApi.PostAccessConditionError](src/resources/access-condition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionApi.postAccessCondition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessConditionDto, AccessConditionApi.PostAccessConditionError&gt;</code>, with `result.value` of type <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccessCondition(request?: AccessConditionApi.PutAccessConditionRequest, options?: RequestOptions): ApiPromise&lt;AccessConditionDto, AccessConditionApi.PutAccessConditionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a specific Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionApi.putAccessCondition();
  // TODO: Handle 'response' of type AccessConditionDto
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionApi.PutAccessConditionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionApi.putAccessCondition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessConditionDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code> | AccessConditionDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionApi.putAccessCondition(request)`

- **OnSuccess**: <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: throws <code>[AccessConditionApi.PutAccessConditionError](src/resources/access-condition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionApi.putAccessCondition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessConditionDto, AccessConditionApi.PutAccessConditionError&gt;</code>, with `result.value` of type <code>[AccessConditionDto](src/models/access-condition-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AccessConditionV2

> Source: [AccessConditionV2](src/resources/access-condition-v2.ts)

<details>
<summary><code>deleteAccessCondition2(request: AccessConditionV2.DeleteAccessCondition2Request, options?: RequestOptions): ApiPromise&lt;undefined, AccessConditionV2.DeleteAccessCondition2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a specific Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessConditionV2.deleteAccessCondition2({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionV2.DeleteAccessCondition2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionV2
  .deleteAccessCondition2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Condition |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionV2.deleteAccessCondition2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessConditionV2.DeleteAccessCondition2Error](src/resources/access-condition-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionV2.deleteAccessCondition2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessConditionV2.DeleteAccessCondition2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessCondition2(request: AccessConditionV2.GetAccessCondition2Request, options?: RequestOptions): ApiPromise&lt;ApiV2AccessConditionsResponse, AccessConditionV2.GetAccessCondition2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionV2.getAccessCondition2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV2AccessConditionsResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionV2.GetAccessCondition2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionV2
  .getAccessCondition2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2AccessConditionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Condition |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionV2.getAccessCondition2(request)`

- **OnSuccess**: <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: throws <code>[AccessConditionV2.GetAccessCondition2Error](src/resources/access-condition-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionV2.getAccessCondition2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2AccessConditionsResponse, AccessConditionV2.GetAccessCondition2Error&gt;</code>, with `result.value` of type <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessConditions2(request?: AccessConditionV2.GetAccessConditions2Request, options?: RequestOptions): ApiPromise&lt;AccessConditionV2DtoAccessConditionListDto, AccessConditionV2.GetAccessConditions2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a page of Aembit Access Conditions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionV2.getAccessConditions2();
  // TODO: Handle 'response' of type AccessConditionV2DtoAccessConditionListDto
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionV2.GetAccessConditions2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionV2.getAccessConditions2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessConditionV2DtoAccessConditionListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionV2.getAccessConditions2(request)`

- **OnSuccess**: <code>[AccessConditionV2DtoAccessConditionListDto](src/models/access-condition-v2-dto-access-condition-list-dto.ts)</code>
- **OnError**: throws <code>[AccessConditionV2.GetAccessConditions2Error](src/resources/access-condition-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionV2.getAccessConditions2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessConditionV2DtoAccessConditionListDto, AccessConditionV2.GetAccessConditions2Error&gt;</code>, with `result.value` of type <code>[AccessConditionV2DtoAccessConditionListDto](src/models/access-condition-v2-dto-access-condition-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAccessCondition2(request: AccessConditionV2.PatchAccessCondition2Request, options?: RequestOptions): ApiPromise&lt;ApiV2AccessConditionsResponse, AccessConditionV2.PatchAccessCondition2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a specific Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionV2.patchAccessCondition2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV2AccessConditionsResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionV2.PatchAccessCondition2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionV2
  .patchAccessCondition2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2AccessConditionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Condition |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[AccessConditionPatchDto](src/models/access-condition-patch-dto.ts)</code> | AccessConditionPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionV2.patchAccessCondition2(request)`

- **OnSuccess**: <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: throws <code>[AccessConditionV2.PatchAccessCondition2Error](src/resources/access-condition-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionV2.patchAccessCondition2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2AccessConditionsResponse, AccessConditionV2.PatchAccessCondition2Error&gt;</code>, with `result.value` of type <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAccessCondition2(request?: AccessConditionV2.PostAccessCondition2Request, options?: RequestOptions): ApiPromise&lt;ApiV2AccessConditionsResponse, AccessConditionV2.PostAccessCondition2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Aembit Access Condition which can then be associated with an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionV2.postAccessCondition2();
  // TODO: Handle 'response' of type ApiV2AccessConditionsResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionV2.PostAccessCondition2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionV2.postAccessCondition2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2AccessConditionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ApiV2AccessConditionsRequest](src/models/unions/api-v2-access-conditions-request.ts)</code> | AccessConditionV2DTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionV2.postAccessCondition2(request)`

- **OnSuccess**: <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: throws <code>[AccessConditionV2.PostAccessCondition2Error](src/resources/access-condition-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionV2.postAccessCondition2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2AccessConditionsResponse, AccessConditionV2.PostAccessCondition2Error&gt;</code>, with `result.value` of type <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccessCondition2(request?: AccessConditionV2.PutAccessCondition2Request, options?: RequestOptions): ApiPromise&lt;ApiV2AccessConditionsResponse, AccessConditionV2.PutAccessCondition2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a specific Access Condition identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessConditionV2.putAccessCondition2();
  // TODO: Handle 'response' of type ApiV2AccessConditionsResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessConditionV2.PutAccessCondition2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessConditionV2.putAccessCondition2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2AccessConditionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ApiV2AccessConditionsRequest](src/models/unions/api-v2-access-conditions-request.ts)</code> | AccessConditionDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessConditionV2.putAccessCondition2(request)`

- **OnSuccess**: <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: throws <code>[AccessConditionV2.PutAccessCondition2Error](src/resources/access-condition-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessConditionV2.putAccessCondition2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2AccessConditionsResponse, AccessConditionV2.PutAccessCondition2Error&gt;</code>, with `result.value` of type <code>[ApiV2AccessConditionsResponse](src/models/unions/api-v2-access-conditions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AccessPolicyDeprecated

> Source: [AccessPolicyDeprecated](src/resources/access-policy-deprecated.ts)

<details>
<summary><code>deleteAccessPolicy(request: AccessPolicyDeprecated.DeleteAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicyDeprecated.DeleteAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicyDeprecated.deleteAccessPolicy({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.DeleteAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated
  .deleteAccessPolicy({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.deleteAccessPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.DeleteAccessPolicyError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.deleteAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicyDeprecated.DeleteAccessPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicies(request?: AccessPolicyDeprecated.GetAccessPoliciesRequest, options?: RequestOptions): ApiPromise&lt;PolicyListDto, AccessPolicyDeprecated.GetAccessPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a page of Access Policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyDeprecated.getAccessPolicies();
  // TODO: Handle 'response' of type PolicyListDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.GetAccessPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated.getAccessPolicies().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | Filter returned access policies using either a string or a key:value combination |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.getAccessPolicies(request)`

- **OnSuccess**: <code>[PolicyListDto](src/models/policy-list-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.GetAccessPoliciesError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.getAccessPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyListDto, AccessPolicyDeprecated.GetAccessPoliciesError&gt;</code>, with `result.value` of type <code>[PolicyListDto](src/models/policy-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicy(request: AccessPolicyDeprecated.GetAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the Access Policy identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyDeprecated.getAccessPolicy({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PolicyExternalDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.GetAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated
  .getAccessPolicy({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.getAccessPolicy(request)`

- **OnSuccess**: <code>[PolicyExternalDto](src/models/policy-external-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.GetAccessPolicyError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.getAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyError&gt;</code>, with `result.value` of type <code>[PolicyExternalDto](src/models/policy-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicyByWorkloads(request: AccessPolicyDeprecated.GetAccessPolicyByWorkloadsRequest, options?: RequestOptions): ApiPromise&lt;PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the Access Policy identified by a Client and Server Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyDeprecated.getAccessPolicyByWorkloads({
    clientWorkloadId: "00000000-0000-0000-0000-000000000000",
    serverWorkloadId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PolicyExternalDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated
  .getAccessPolicyByWorkloads({
    clientWorkloadId: "00000000-0000-0000-0000-000000000000",
    serverWorkloadId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clientWorkloadId</code> | <code>string</code> | ID of Client Workload |
| <code>serverWorkloadId</code> | <code>string</code> | ID of Server Workload |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.getAccessPolicyByWorkloads(request)`

- **OnSuccess**: <code>[PolicyExternalDto](src/models/policy-external-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.getAccessPolicyByWorkloads(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError&gt;</code>, with `result.value` of type <code>[PolicyExternalDto](src/models/policy-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAccessPolicy(request: AccessPolicyDeprecated.PatchAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;PolicyDto, AccessPolicyDeprecated.PatchAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyDeprecated.patchAccessPolicy({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.PatchAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated
  .patchAccessPolicy({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[PolicyPatchDto](src/models/policy-patch-dto.ts)</code> | PolicyPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.patchAccessPolicy(request)`

- **OnSuccess**: <code>[PolicyDto](src/models/policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.PatchAccessPolicyError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.patchAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyDto, AccessPolicyDeprecated.PatchAccessPolicyError&gt;</code>, with `result.value` of type <code>[PolicyDto](src/models/policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAccessPolicy(request?: AccessPolicyDeprecated.PostAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;PolicyDto, AccessPolicyDeprecated.PostAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyDeprecated.postAccessPolicy();
  // TODO: Handle 'response' of type PolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.PostAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated.postAccessPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[PolicyDto](src/models/policy-dto.ts)</code> | PolicyDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.postAccessPolicy(request)`

- **OnSuccess**: <code>[PolicyDto](src/models/policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.PostAccessPolicyError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.postAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyDto, AccessPolicyDeprecated.PostAccessPolicyError&gt;</code>, with `result.value` of type <code>[PolicyDto](src/models/policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAccessPolicyNote(request: AccessPolicyDeprecated.PostAccessPolicyNoteRequest, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicyDeprecated.PostAccessPolicyNoteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a note to an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicyDeprecated.postAccessPolicyNote({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.PostAccessPolicyNoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated
  .postAccessPolicyNote({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[PolicyNoteDto](src/models/policy-note-dto.ts)</code> | PolicyNoteDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.postAccessPolicyNote(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.PostAccessPolicyNoteError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.postAccessPolicyNote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicyDeprecated.PostAccessPolicyNoteError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccessPolicy(request?: AccessPolicyDeprecated.PutAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;PolicyDto, AccessPolicyDeprecated.PutAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyDeprecated.putAccessPolicy();
  // TODO: Handle 'response' of type PolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyDeprecated.PutAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyDeprecated.putAccessPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[PolicyDto](src/models/policy-dto.ts)</code> | PolicyDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyDeprecated.putAccessPolicy(request)`

- **OnSuccess**: <code>[PolicyDto](src/models/policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyDeprecated.PutAccessPolicyError](src/resources/access-policy-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyDeprecated.putAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyDto, AccessPolicyDeprecated.PutAccessPolicyError&gt;</code>, with `result.value` of type <code>[PolicyDto](src/models/policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AccessPolicyV2

> Source: [AccessPolicyV2](src/resources/access-policy-v2.ts)

<details>
<summary><code>deleteAccessPolicyV2(request: AccessPolicyV2.DeleteAccessPolicyV2Request, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicyV2.DeleteAccessPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicyV2.deleteAccessPolicyV2({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.DeleteAccessPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2
  .deleteAccessPolicyV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.deleteAccessPolicyV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicyV2.DeleteAccessPolicyV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.deleteAccessPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicyV2.DeleteAccessPolicyV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPoliciesV2(request?: AccessPolicyV2.GetAccessPoliciesV2Request, options?: RequestOptions): ApiPromise&lt;GetPolicyDtoListDto, AccessPolicyV2.GetAccessPoliciesV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a page of Access Policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.getAccessPoliciesV2();
  // TODO: Handle 'response' of type GetPolicyDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.GetAccessPoliciesV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2.getAccessPoliciesV2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | Filter returned access policies using either a string or a key:value combination |
| <code>order?</code> | <code>string</code> | -<br>**Default**: "ModifiedAt desc" |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>query?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.getAccessPoliciesV2(request)`

- **OnSuccess**: <code>[GetPolicyDtoListDto](src/models/get-policy-dto-list-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.GetAccessPoliciesV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.getAccessPoliciesV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyDtoListDto, AccessPolicyV2.GetAccessPoliciesV2Error&gt;</code>, with `result.value` of type <code>[GetPolicyDtoListDto](src/models/get-policy-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicyByWorkloadsV2(request: AccessPolicyV2.GetAccessPolicyByWorkloadsV2Request, options?: RequestOptions): ApiPromise&lt;GetPolicyDto, AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the Access Policy identified by a Client and Server Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.getAccessPolicyByWorkloadsV2({
    clientWorkloadId: "00000000-0000-0000-0000-000000000000",
    serverWorkloadId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type GetPolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2
  .getAccessPolicyByWorkloadsV2({
    clientWorkloadId: "00000000-0000-0000-0000-000000000000",
    serverWorkloadId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clientWorkloadId</code> | <code>string</code> | ID of Client Workload |
| <code>serverWorkloadId</code> | <code>string</code> | ID of Server Workload |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.getAccessPolicyByWorkloadsV2(request)`

- **OnSuccess**: <code>[GetPolicyDto](src/models/get-policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.getAccessPolicyByWorkloadsV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyDto, AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error&gt;</code>, with `result.value` of type <code>[GetPolicyDto](src/models/get-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicyCredentialMappingsV2(request: AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Request, options?: RequestOptions): ApiPromise&lt;PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves credential mappings of Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.getAccessPolicyCredentialMappingsV2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PolicyNoteDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2
  .getAccessPolicyCredentialMappingsV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyNoteDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.getAccessPolicyCredentialMappingsV2(request)`

- **OnSuccess**: <code>[PolicyNoteDtoListDto](src/models/policy-note-dto-list-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.getAccessPolicyCredentialMappingsV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error&gt;</code>, with `result.value` of type <code>[PolicyNoteDtoListDto](src/models/policy-note-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicyNotesV2(request: AccessPolicyV2.GetAccessPolicyNotesV2Request, options?: RequestOptions): ApiPromise&lt;PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyNotesV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves note information for an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.getAccessPolicyNotesV2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type PolicyNoteDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.GetAccessPolicyNotesV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2
  .getAccessPolicyNotesV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolicyNoteDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.getAccessPolicyNotesV2(request)`

- **OnSuccess**: <code>[PolicyNoteDtoListDto](src/models/policy-note-dto-list-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.GetAccessPolicyNotesV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.getAccessPolicyNotesV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyNotesV2Error&gt;</code>, with `result.value` of type <code>[PolicyNoteDtoListDto](src/models/policy-note-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicyV2(request: AccessPolicyV2.GetAccessPolicyV2Request, options?: RequestOptions): ApiPromise&lt;GetPolicyDto, AccessPolicyV2.GetAccessPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the Access Policy identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.getAccessPolicyV2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type GetPolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.GetAccessPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2
  .getAccessPolicyV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.getAccessPolicyV2(request)`

- **OnSuccess**: <code>[GetPolicyDto](src/models/get-policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.GetAccessPolicyV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.getAccessPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyDto, AccessPolicyV2.GetAccessPolicyV2Error&gt;</code>, with `result.value` of type <code>[GetPolicyDto](src/models/get-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAccessPolicyV2(request: AccessPolicyV2.PatchAccessPolicyV2Request, options?: RequestOptions): ApiPromise&lt;CreatePolicyDto, AccessPolicyV2.PatchAccessPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.patchAccessPolicyV2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type CreatePolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.PatchAccessPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2
  .patchAccessPolicyV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |
| <code>body?</code> | <code>[PatchPolicyV2Dto](src/models/patch-policy-v2-dto.ts)</code> | PatchPolicyV2DTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.patchAccessPolicyV2(request)`

- **OnSuccess**: <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.PatchAccessPolicyV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.patchAccessPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePolicyDto, AccessPolicyV2.PatchAccessPolicyV2Error&gt;</code>, with `result.value` of type <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAccessPolicyNoteV2(request: AccessPolicyV2.PostAccessPolicyNoteV2Request, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicyV2.PostAccessPolicyNoteV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a note to an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicyV2.postAccessPolicyNoteV2({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.PostAccessPolicyNoteV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2
  .postAccessPolicyNoteV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Access Policy |
| <code>body?</code> | <code>[PolicyNoteDto](src/models/policy-note-dto.ts)</code> | PolicyNoteDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.postAccessPolicyNoteV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicyV2.PostAccessPolicyNoteV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.postAccessPolicyNoteV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicyV2.PostAccessPolicyNoteV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAccessPolicyV2(request?: AccessPolicyV2.PostAccessPolicyV2Request, options?: RequestOptions): ApiPromise&lt;CreatePolicyDto, AccessPolicyV2.PostAccessPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.postAccessPolicyV2();
  // TODO: Handle 'response' of type CreatePolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.PostAccessPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2.postAccessPolicyV2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code> | CreatePolicyDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.postAccessPolicyV2(request)`

- **OnSuccess**: <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.PostAccessPolicyV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.postAccessPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePolicyDto, AccessPolicyV2.PostAccessPolicyV2Error&gt;</code>, with `result.value` of type <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccessPolicyV2(request?: AccessPolicyV2.PutAccessPolicyV2Request, options?: RequestOptions): ApiPromise&lt;CreatePolicyDto, AccessPolicyV2.PutAccessPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an Access Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicyV2.putAccessPolicyV2();
  // TODO: Handle 'response' of type CreatePolicyDto
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicyV2.PutAccessPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicyV2.putAccessPolicyV2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code> | CreatePolicyDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicyV2.putAccessPolicyV2(request)`

- **OnSuccess**: <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code>
- **OnError**: throws <code>[AccessPolicyV2.PutAccessPolicyV2Error](src/resources/access-policy-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicyV2.putAccessPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePolicyDto, AccessPolicyV2.PutAccessPolicyV2Error&gt;</code>, with `result.value` of type <code>[CreatePolicyDto](src/models/create-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AgentController

> Source: [AgentController](src/resources/agent-controller.ts)

<details>
<summary><code>deleteAgentController(request: AgentController.DeleteAgentControllerRequest, options?: RequestOptions): ApiPromise&lt;undefined, AgentController.DeleteAgentControllerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an Agent Controller identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.agentController.deleteAgentController({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type AgentController.DeleteAgentControllerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentController
  .deleteAgentController({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Agent Controller |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentController.deleteAgentController(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AgentController.DeleteAgentControllerError](src/resources/agent-controller.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentController.deleteAgentController(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AgentController.DeleteAgentControllerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAgentController(request: AgentController.GetAgentControllerRequest, options?: RequestOptions): ApiPromise&lt;AgentControllerDto, AgentController.GetAgentControllerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get an Agent Controller identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentController.getAgentController({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AgentControllerDto
} catch (err) {
  // TODO: Handle 'err' of type AgentController.GetAgentControllerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentController
  .getAgentController({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentControllerDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Agent Controller |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentController.getAgentController(request)`

- **OnSuccess**: <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: throws <code>[AgentController.GetAgentControllerError](src/resources/agent-controller.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentController.getAgentController(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentControllerDto, AgentController.GetAgentControllerError&gt;</code>, with `result.value` of type <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAgentControllers(request?: AgentController.GetAgentControllersRequest, options?: RequestOptions): ApiPromise&lt;AgentControllerListDto, AgentController.GetAgentControllersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Agent Controllers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentController.getAgentControllers();
  // TODO: Handle 'response' of type AgentControllerListDto
} catch (err) {
  // TODO: Handle 'err' of type AgentController.GetAgentControllersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentController.getAgentControllers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentControllerListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>checkTlsType?</code> | <code>boolean</code> | -<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentController.getAgentControllers(request)`

- **OnSuccess**: <code>[AgentControllerListDto](src/models/agent-controller-list-dto.ts)</code>
- **OnError**: throws <code>[AgentController.GetAgentControllersError](src/resources/agent-controller.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentController.getAgentControllers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentControllerListDto, AgentController.GetAgentControllersError&gt;</code>, with `result.value` of type <code>[AgentControllerListDto](src/models/agent-controller-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAgentController(request: AgentController.PatchAgentControllerRequest, options?: RequestOptions): ApiPromise&lt;AgentControllerDto, AgentController.PatchAgentControllerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch an Agent Controller identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentController.patchAgentController({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AgentControllerDto
} catch (err) {
  // TODO: Handle 'err' of type AgentController.PatchAgentControllerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentController
  .patchAgentController({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentControllerDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Agent Controller |
| <code>body?</code> | <code>[AgentControllerPatchDto](src/models/agent-controller-patch-dto.ts)</code> | AgentControllerPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentController.patchAgentController(request)`

- **OnSuccess**: <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: throws <code>[AgentController.PatchAgentControllerError](src/resources/agent-controller.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentController.patchAgentController(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentControllerDto, AgentController.PatchAgentControllerError&gt;</code>, with `result.value` of type <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAgentController(request?: AgentController.PostAgentControllerRequest, options?: RequestOptions): ApiPromise&lt;AgentControllerDto, AgentController.PostAgentControllerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Agent Controller.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentController.postAgentController();
  // TODO: Handle 'response' of type AgentControllerDto
} catch (err) {
  // TODO: Handle 'err' of type AgentController.PostAgentControllerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentController.postAgentController().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentControllerDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code> | AgentControllerDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentController.postAgentController(request)`

- **OnSuccess**: <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: throws <code>[AgentController.PostAgentControllerError](src/resources/agent-controller.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentController.postAgentController(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentControllerDto, AgentController.PostAgentControllerError&gt;</code>, with `result.value` of type <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAgentControllerDeviceCode(request: AgentController.PostAgentControllerDeviceCodeRequest, options?: RequestOptions): ApiPromise&lt;AgentControllerDeviceCodeDto, AgentController.PostAgentControllerDeviceCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generate a Device Code for an Agent Controller.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentController.postAgentControllerDeviceCode({
    agentControllerExternalId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AgentControllerDeviceCodeDto
} catch (err) {
  // TODO: Handle 'err' of type AgentController.PostAgentControllerDeviceCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentController
  .postAgentControllerDeviceCode({ agentControllerExternalId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentControllerDeviceCodeDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>agentControllerExternalId</code> | <code>string</code> | ID of Agent Controller |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentController.postAgentControllerDeviceCode(request)`

- **OnSuccess**: <code>[AgentControllerDeviceCodeDto](src/models/agent-controller-device-code-dto.ts)</code>
- **OnError**: throws <code>[AgentController.PostAgentControllerDeviceCodeError](src/resources/agent-controller.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentController.postAgentControllerDeviceCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentControllerDeviceCodeDto, AgentController.PostAgentControllerDeviceCodeError&gt;</code>, with `result.value` of type <code>[AgentControllerDeviceCodeDto](src/models/agent-controller-device-code-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAgentController(request?: AgentController.PutAgentControllerRequest, options?: RequestOptions): ApiPromise&lt;AgentControllerDto, AgentController.PutAgentControllerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an Agent Controller.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentController.putAgentController();
  // TODO: Handle 'response' of type AgentControllerDto
} catch (err) {
  // TODO: Handle 'err' of type AgentController.PutAgentControllerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentController.putAgentController().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentControllerDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code> | AgentControllerDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentController.putAgentController(request)`

- **OnSuccess**: <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: throws <code>[AgentController.PutAgentControllerError](src/resources/agent-controller.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentController.putAgentController(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentControllerDto, AgentController.PutAgentControllerError&gt;</code>, with `result.value` of type <code>[AgentControllerDto](src/models/agent-controller-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AuditLog

> Source: [AuditLog](src/resources/audit-log.ts)

<details>
<summary><code>getAuditLog(request: AuditLog.GetAuditLogRequest, options?: RequestOptions): ApiPromise&lt;AuditLogDto, AuditLog.GetAuditLogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get an Audit Log event identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.auditLog.getAuditLog({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type AuditLogDto
} catch (err) {
  // TODO: Handle 'err' of type AuditLog.GetAuditLogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.auditLog
  .getAuditLog({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuditLogDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Audit Log |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.auditLog.getAuditLog(request)`

- **OnSuccess**: <code>[AuditLogDto](src/models/audit-log-dto.ts)</code>
- **OnError**: throws <code>[AuditLog.GetAuditLogError](src/resources/audit-log.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.auditLog.getAuditLog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuditLogDto, AuditLog.GetAuditLogError&gt;</code>, with `result.value` of type <code>[AuditLogDto](src/models/audit-log-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAuditLogs(request?: AuditLog.GetAuditLogsRequest, options?: RequestOptions): ApiPromise&lt;AuditLogListDto, AuditLog.GetAuditLogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Audit Log events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.auditLog.getAuditLogs();
  // TODO: Handle 'response' of type AuditLogListDto
} catch (err) {
  // TODO: Handle 'err' of type AuditLog.GetAuditLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.auditLog.getAuditLogs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuditLogListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>order?</code> | <code>string</code> | - |
| <code>search?</code> | <code>string</code> | - |
| <code>spanLastMinutes?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>spanLastDays?</code> | <code>number</code> | -<br>**Default**: 30 |
| <code>startDate?</code> | <code>Date</code> (date-time) | - |
| <code>endDate?</code> | <code>Date</code> (date-time) | - |
| <code>category?</code> | <code>string</code> | - |
| <code>severity?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.auditLog.getAuditLogs(request)`

- **OnSuccess**: <code>[AuditLogListDto](src/models/audit-log-list-dto.ts)</code>
- **OnError**: throws <code>[AuditLog.GetAuditLogsError](src/resources/audit-log.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.auditLog.getAuditLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuditLogListDto, AuditLog.GetAuditLogsError&gt;</code>, with `result.value` of type <code>[AuditLogListDto](src/models/audit-log-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Auth

> Source: [Auth](src/resources/auth.ts)

<details>
<summary><code>edgeApiAuth(request?: Auth.EdgeApiAuthRequest, options?: RequestOptions): ApiPromise&lt;TokenDto, Auth.EdgeApiAuthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Bootstraps a session with the Aembit Edge API. This endpoint authenticates a Client Workload by
verifying its identity against a specific Aembit Trust Provider. The Trust Provider must be configured in the
Aembit Console to match the environment where the workload is running. Supported Trust Provider types include
AWS Metadata Service, AWS Role, GCP Identity Token, GitHub Action ID Token, GitLab Job ID Token, Kubernetes Service Account,
OIDC ID Token, and Terraform Cloud Identity Token.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.auth2.edgeApiAuth();
  // TODO: Handle 'response' of type TokenDto
} catch (err) {
  // TODO: Handle 'err' of type Auth.EdgeApiAuthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.auth2.edgeApiAuth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TokenDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | The Resource Set ID corresponding to the Trust Provider you want to authenticate with. If not specified, the default Resource Set will be used. |
| <code>body?</code> | <code>[AuthRequest](src/models/auth-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.auth2.edgeApiAuth(request)`

- **OnSuccess**: <code>[TokenDto](src/models/token-dto.ts)</code>
- **OnError**: throws <code>[Auth.EdgeApiAuthError](src/resources/auth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.auth2.edgeApiAuth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TokenDto, Auth.EdgeApiAuthError&gt;</code>, with `result.value` of type <code>[TokenDto](src/models/token-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClientWorkload

> Source: [ClientWorkload](src/resources/client-workload.ts)

<details>
<summary><code>deleteClientWorkload(request: ClientWorkload.DeleteClientWorkloadRequest, options?: RequestOptions): ApiPromise&lt;undefined, ClientWorkload.DeleteClientWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Client Workload identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clientWorkload.deleteClientWorkload({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type ClientWorkload.DeleteClientWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientWorkload
  .deleteClientWorkload({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Client Workload |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientWorkload.deleteClientWorkload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClientWorkload.DeleteClientWorkloadError](src/resources/client-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientWorkload.deleteClientWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClientWorkload.DeleteClientWorkloadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClientIdentifiers(options?: RequestOptions): ApiPromise&lt;ClientIdentifierExternalDto[], ClientWorkload.GetClientIdentifiersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get list of client identifier objects

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientWorkload.getClientIdentifiers();
  // TODO: Handle 'response' of type ClientIdentifierExternalDto[]
} catch (err) {
  // TODO: Handle 'err' of type ClientWorkload.GetClientIdentifiersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientWorkload.getClientIdentifiers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientIdentifierExternalDto[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientWorkload.getClientIdentifiers()`

- **OnSuccess**: <code>[ClientIdentifierExternalDto](src/models/client-identifier-external-dto.ts)[]</code>
- **OnError**: throws <code>[ClientWorkload.GetClientIdentifiersError](src/resources/client-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientWorkload.getClientIdentifiers().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientIdentifierExternalDto[], ClientWorkload.GetClientIdentifiersError&gt;</code>, with `result.value` of type <code>[ClientIdentifierExternalDto](src/models/client-identifier-external-dto.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClientWorkload(request: ClientWorkload.GetClientWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ClientWorkloadExternalDto, ClientWorkload.GetClientWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Client Workload identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientWorkload.getClientWorkload({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ClientWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ClientWorkload.GetClientWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientWorkload
  .getClientWorkload({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Client Workload |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientWorkload.getClientWorkload(request)`

- **OnSuccess**: <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ClientWorkload.GetClientWorkloadError](src/resources/client-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientWorkload.getClientWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientWorkloadExternalDto, ClientWorkload.GetClientWorkloadError&gt;</code>, with `result.value` of type <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClientWorkloads(request?: ClientWorkload.GetClientWorkloadsRequest, options?: RequestOptions): ApiPromise&lt;ClientWorkloadListDto, ClientWorkload.GetClientWorkloadsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Client Workloads.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientWorkload.getClientWorkloads();
  // TODO: Handle 'response' of type ClientWorkloadListDto
} catch (err) {
  // TODO: Handle 'err' of type ClientWorkload.GetClientWorkloadsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientWorkload.getClientWorkloads().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientWorkloadListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientWorkload.getClientWorkloads(request)`

- **OnSuccess**: <code>[ClientWorkloadListDto](src/models/client-workload-list-dto.ts)</code>
- **OnError**: throws <code>[ClientWorkload.GetClientWorkloadsError](src/resources/client-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientWorkload.getClientWorkloads(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientWorkloadListDto, ClientWorkload.GetClientWorkloadsError&gt;</code>, with `result.value` of type <code>[ClientWorkloadListDto](src/models/client-workload-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchClientWorkload(request: ClientWorkload.PatchClientWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ClientWorkloadExternalDto, ClientWorkload.PatchClientWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Client Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientWorkload.patchClientWorkload({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ClientWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ClientWorkload.PatchClientWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientWorkload
  .patchClientWorkload({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Client Workload |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ClientWorkloadPatchDto](src/models/client-workload-patch-dto.ts)</code> | ClientWorkloadPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientWorkload.patchClientWorkload(request)`

- **OnSuccess**: <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ClientWorkload.PatchClientWorkloadError](src/resources/client-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientWorkload.patchClientWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientWorkloadExternalDto, ClientWorkload.PatchClientWorkloadError&gt;</code>, with `result.value` of type <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postClientWorkload(request?: ClientWorkload.PostClientWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ClientWorkloadExternalDto, ClientWorkload.PostClientWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Client Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientWorkload.postClientWorkload();
  // TODO: Handle 'response' of type ClientWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ClientWorkload.PostClientWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientWorkload.postClientWorkload().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code> | ClientWorkloadExternalDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientWorkload.postClientWorkload(request)`

- **OnSuccess**: <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ClientWorkload.PostClientWorkloadError](src/resources/client-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientWorkload.postClientWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientWorkloadExternalDto, ClientWorkload.PostClientWorkloadError&gt;</code>, with `result.value` of type <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putClientWorkload(request?: ClientWorkload.PutClientWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ClientWorkloadExternalDto, ClientWorkload.PutClientWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Client Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientWorkload.putClientWorkload();
  // TODO: Handle 'response' of type ClientWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ClientWorkload.PutClientWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientWorkload.putClientWorkload().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code> | ClientWorkloadExternalDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientWorkload.putClientWorkload(request)`

- **OnSuccess**: <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ClientWorkload.PutClientWorkloadError](src/resources/client-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientWorkload.putClientWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientWorkloadExternalDto, ClientWorkload.PutClientWorkloadError&gt;</code>, with `result.value` of type <code>[ClientWorkloadExternalDto](src/models/client-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Compliance

> Source: [Compliance](src/resources/compliance.ts)

<details>
<summary><code>getComplianceSettings(options?: RequestOptions): ApiPromise&lt;SettingDto[], Compliance.GetComplianceSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets global compliance settings which control the rules for creating access policy and other entities

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compliance.getComplianceSettings();
  // TODO: Handle 'response' of type SettingDto[]
} catch (err) {
  // TODO: Handle 'err' of type Compliance.GetComplianceSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance.getComplianceSettings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettingDto[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.getComplianceSettings()`

- **OnSuccess**: <code>[SettingDto](src/models/setting-dto.ts)[]</code>
- **OnError**: throws <code>[Compliance.GetComplianceSettingsError](src/resources/compliance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compliance.getComplianceSettings().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettingDto[], Compliance.GetComplianceSettingsError&gt;</code>, with `result.value` of type <code>[SettingDto](src/models/setting-dto.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComplianceSetting(request?: Compliance.UpdateComplianceSettingRequest, options?: RequestOptions): ApiPromise&lt;SettingDto, Compliance.UpdateComplianceSettingError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compliance.updateComplianceSetting();
  // TODO: Handle 'response' of type SettingDto
} catch (err) {
  // TODO: Handle 'err' of type Compliance.UpdateComplianceSettingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance.updateComplianceSetting().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettingDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SettingDto](src/models/setting-dto.ts)</code> | SettingDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.updateComplianceSetting(request)`

- **OnSuccess**: <code>[SettingDto](src/models/setting-dto.ts)</code>
- **OnError**: throws <code>[Compliance.UpdateComplianceSettingError](src/resources/compliance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compliance.updateComplianceSetting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettingDto, Compliance.UpdateComplianceSettingError&gt;</code>, with `result.value` of type <code>[SettingDto](src/models/setting-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContentSecurityApi

> Source: [ContentSecurityApi](src/resources/content-security-api.ts)

<details>
<summary><code>deleteContentSecurity(request: ContentSecurityApi.DeleteContentSecurityRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContentSecurityApi.DeleteContentSecurityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Content Security identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contentSecurityApi.deleteContentSecurity({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type ContentSecurityApi.DeleteContentSecurityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contentSecurityApi
  .deleteContentSecurity({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Content Security |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contentSecurityApi.deleteContentSecurity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContentSecurityApi.DeleteContentSecurityError](src/resources/content-security-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contentSecurityApi.deleteContentSecurity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContentSecurityApi.DeleteContentSecurityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContentSecurity(request: ContentSecurityApi.GetContentSecurityRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.GetContentSecurityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Content Security identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contentSecurityApi.getContentSecurity({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV1ContentSecurityResponse
} catch (err) {
  // TODO: Handle 'err' of type ContentSecurityApi.GetContentSecurityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contentSecurityApi
  .getContentSecurity({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ContentSecurityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Content Security |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contentSecurityApi.getContentSecurity(request)`

- **OnSuccess**: <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: throws <code>[ContentSecurityApi.GetContentSecurityError](src/resources/content-security-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contentSecurityApi.getContentSecurity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.GetContentSecurityError&gt;</code>, with `result.value` of type <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContentSecurityList(request?: ContentSecurityApi.GetContentSecurityListRequest, options?: RequestOptions): ApiPromise&lt;ContentSecurityDtoListDto, ContentSecurityApi.GetContentSecurityListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Content Security.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contentSecurityApi.getContentSecurityList();
  // TODO: Handle 'response' of type ContentSecurityDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type ContentSecurityApi.GetContentSecurityListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contentSecurityApi.getContentSecurityList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContentSecurityDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contentSecurityApi.getContentSecurityList(request)`

- **OnSuccess**: <code>[ContentSecurityDtoListDto](src/models/content-security-dto-list-dto.ts)</code>
- **OnError**: throws <code>[ContentSecurityApi.GetContentSecurityListError](src/resources/content-security-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contentSecurityApi.getContentSecurityList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContentSecurityDtoListDto, ContentSecurityApi.GetContentSecurityListError&gt;</code>, with `result.value` of type <code>[ContentSecurityDtoListDto](src/models/content-security-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchContentSecurity(request: ContentSecurityApi.PatchContentSecurityRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.PatchContentSecurityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Content Security identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contentSecurityApi.patchContentSecurity({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV1ContentSecurityResponse
} catch (err) {
  // TODO: Handle 'err' of type ContentSecurityApi.PatchContentSecurityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contentSecurityApi
  .patchContentSecurity({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ContentSecurityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Content Security |
| <code>body?</code> | <code>[ContentSecurityPatchDto](src/models/content-security-patch-dto.ts)</code> | ContentSecurityPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contentSecurityApi.patchContentSecurity(request)`

- **OnSuccess**: <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: throws <code>[ContentSecurityApi.PatchContentSecurityError](src/resources/content-security-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contentSecurityApi.patchContentSecurity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.PatchContentSecurityError&gt;</code>, with `result.value` of type <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postContentSecurity(request?: ContentSecurityApi.PostContentSecurityRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.PostContentSecurityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Content Security.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contentSecurityApi.postContentSecurity();
  // TODO: Handle 'response' of type ApiV1ContentSecurityResponse
} catch (err) {
  // TODO: Handle 'err' of type ContentSecurityApi.PostContentSecurityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contentSecurityApi.postContentSecurity().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ContentSecurityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1ContentSecurityRequest](src/models/unions/api-v1-content-security-request.ts)</code> | ContentSecurityDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contentSecurityApi.postContentSecurity(request)`

- **OnSuccess**: <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: throws <code>[ContentSecurityApi.PostContentSecurityError](src/resources/content-security-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contentSecurityApi.postContentSecurity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.PostContentSecurityError&gt;</code>, with `result.value` of type <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putContentSecurity(request?: ContentSecurityApi.PutContentSecurityRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.PutContentSecurityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Content Security.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contentSecurityApi.putContentSecurity();
  // TODO: Handle 'response' of type ApiV1ContentSecurityResponse
} catch (err) {
  // TODO: Handle 'err' of type ContentSecurityApi.PutContentSecurityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contentSecurityApi.putContentSecurity().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ContentSecurityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1ContentSecurityRequest](src/models/unions/api-v1-content-security-request.ts)</code> | ContentSecurityDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contentSecurityApi.putContentSecurity(request)`

- **OnSuccess**: <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: throws <code>[ContentSecurityApi.PutContentSecurityError](src/resources/content-security-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contentSecurityApi.putContentSecurity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ContentSecurityResponse, ContentSecurityApi.PutContentSecurityError&gt;</code>, with `result.value` of type <code>[ApiV1ContentSecurityResponse](src/models/unions/api-v1-content-security-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CredentialProviderDeprecated

> Source: [CredentialProviderDeprecated](src/resources/credential-provider-deprecated.ts)

<details>
<summary><code>deleteCredentialProvider(request: CredentialProviderDeprecated.DeleteCredentialProviderRequest, options?: RequestOptions): ApiPromise&lt;undefined, CredentialProviderDeprecated.DeleteCredentialProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Credential Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.credentialProviderDeprecated.deleteCredentialProvider({
    id: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.DeleteCredentialProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated
  .deleteCredentialProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.deleteCredentialProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.DeleteCredentialProviderError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.deleteCredentialProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CredentialProviderDeprecated.DeleteCredentialProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProvider(request: CredentialProviderDeprecated.GetCredentialProviderRequest, options?: RequestOptions): ApiPromise&lt;CredentialProviderUidto, CredentialProviderDeprecated.GetCredentialProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Credential Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderDeprecated.getCredentialProvider({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type CredentialProviderUidto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.GetCredentialProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated
  .getCredentialProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CredentialProviderUidto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.getCredentialProvider(request)`

- **OnSuccess**: <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.GetCredentialProviderError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.getCredentialProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CredentialProviderUidto, CredentialProviderDeprecated.GetCredentialProviderError&gt;</code>, with `result.value` of type <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviderAuthorization(request: CredentialProviderDeprecated.GetCredentialProviderAuthorizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, CredentialProviderDeprecated.GetCredentialProviderAuthorizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Credential Provider Authorization URL identified by the Credential Provider ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.credentialProviderDeprecated.getCredentialProviderAuthorization({
    id: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.GetCredentialProviderAuthorizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated
  .getCredentialProviderAuthorization({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.getCredentialProviderAuthorization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.GetCredentialProviderAuthorizationError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.getCredentialProviderAuthorization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CredentialProviderDeprecated.GetCredentialProviderAuthorizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviderVerification(request: CredentialProviderDeprecated.GetCredentialProviderVerificationRequest, options?: RequestOptions): ApiPromise&lt;GenericResponseDto, CredentialProviderDeprecated.GetCredentialProviderVerificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify the Credential Provider will successfully return a credential.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderDeprecated.getCredentialProviderVerification({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type GenericResponseDto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.GetCredentialProviderVerificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated
  .getCredentialProviderVerification({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenericResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.getCredentialProviderVerification(request)`

- **OnSuccess**: <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.GetCredentialProviderVerificationError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.getCredentialProviderVerification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenericResponseDto, CredentialProviderDeprecated.GetCredentialProviderVerificationError&gt;</code>, with `result.value` of type <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviders(request?: CredentialProviderDeprecated.GetCredentialProvidersRequest, options?: RequestOptions): ApiPromise&lt;CredentialProviderUidtoCredentialProviderListDto, CredentialProviderDeprecated.GetCredentialProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Credential Providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderDeprecated.getCredentialProviders();
  // TODO: Handle 'response' of type CredentialProviderUidtoCredentialProviderListDto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.GetCredentialProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated.getCredentialProviders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CredentialProviderUidtoCredentialProviderListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.getCredentialProviders(request)`

- **OnSuccess**: <code>[CredentialProviderUidtoCredentialProviderListDto](src/models/credential-provider-uidto-credential-provider-list-dto.ts)</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.GetCredentialProvidersError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.getCredentialProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CredentialProviderUidtoCredentialProviderListDto, CredentialProviderDeprecated.GetCredentialProvidersError&gt;</code>, with `result.value` of type <code>[CredentialProviderUidtoCredentialProviderListDto](src/models/credential-provider-uidto-credential-provider-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchCredentialProvider(request: CredentialProviderDeprecated.PatchCredentialProviderRequest, options?: RequestOptions): ApiPromise&lt;CredentialProviderUidto, CredentialProviderDeprecated.PatchCredentialProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Credential Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderDeprecated.patchCredentialProvider({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type CredentialProviderUidto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.PatchCredentialProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated
  .patchCredentialProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CredentialProviderUidto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[CredentialProviderPatchDto](src/models/credential-provider-patch-dto.ts)</code> | CredentialProviderPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.patchCredentialProvider(request)`

- **OnSuccess**: <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.PatchCredentialProviderError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.patchCredentialProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CredentialProviderUidto, CredentialProviderDeprecated.PatchCredentialProviderError&gt;</code>, with `result.value` of type <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postCredentialProvider(request?: CredentialProviderDeprecated.PostCredentialProviderRequest, options?: RequestOptions): ApiPromise&lt;CredentialProviderUidto, CredentialProviderDeprecated.PostCredentialProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Credential Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderDeprecated.postCredentialProvider();
  // TODO: Handle 'response' of type CredentialProviderUidto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.PostCredentialProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated.postCredentialProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CredentialProviderUidto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[CredentialProviderDto](src/models/credential-provider-dto.ts)</code> | CredentialProviderDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.postCredentialProvider(request)`

- **OnSuccess**: <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.PostCredentialProviderError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.postCredentialProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CredentialProviderUidto, CredentialProviderDeprecated.PostCredentialProviderError&gt;</code>, with `result.value` of type <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCredentialProvider(request?: CredentialProviderDeprecated.PutCredentialProviderRequest, options?: RequestOptions): ApiPromise&lt;CredentialProviderUidto, CredentialProviderDeprecated.PutCredentialProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Credential Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderDeprecated.putCredentialProvider();
  // TODO: Handle 'response' of type CredentialProviderUidto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderDeprecated.PutCredentialProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderDeprecated.putCredentialProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CredentialProviderUidto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[CredentialProviderDto](src/models/credential-provider-dto.ts)</code> | CredentialProviderDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderDeprecated.putCredentialProvider(request)`

- **OnSuccess**: <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: throws <code>[CredentialProviderDeprecated.PutCredentialProviderError](src/resources/credential-provider-deprecated.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderDeprecated.putCredentialProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CredentialProviderUidto, CredentialProviderDeprecated.PutCredentialProviderError&gt;</code>, with `result.value` of type <code>[CredentialProviderUidto](src/models/credential-provider-uidto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CredentialProviderIntegration

> Source: [CredentialProviderIntegration](src/resources/credential-provider-integration.ts)

<details>
<summary><code>deleteCredentialProviderIntegration(request: CredentialProviderIntegration.DeleteCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, CredentialProviderIntegration.DeleteCredentialProviderIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Credential Provider Integration identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.credentialProviderIntegration.deleteCredentialProviderIntegration({
    id: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderIntegration.DeleteCredentialProviderIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderIntegration
  .deleteCredentialProviderIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider Integration |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderIntegration.deleteCredentialProviderIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CredentialProviderIntegration.DeleteCredentialProviderIntegrationError](src/resources/credential-provider-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderIntegration.deleteCredentialProviderIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CredentialProviderIntegration.DeleteCredentialProviderIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviderIntegration(request: CredentialProviderIntegration.GetCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.GetCredentialProviderIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Credential Provider Integration identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderIntegration.getCredentialProviderIntegration({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV1CredentialIntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderIntegration.GetCredentialProviderIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderIntegration
  .getCredentialProviderIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1CredentialIntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider Integration |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderIntegration.getCredentialProviderIntegration(request)`

- **OnSuccess**: <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderIntegration.GetCredentialProviderIntegrationError](src/resources/credential-provider-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderIntegration.getCredentialProviderIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.GetCredentialProviderIntegrationError&gt;</code>, with `result.value` of type <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviderIntegrationList(request: CredentialProviderIntegration.GetCredentialProviderIntegrationListRequest, options?: RequestOptions): ApiPromise&lt;GuidStringKeyValuePairDto[], CredentialProviderIntegration.GetCredentialProviderIntegrationListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of Credential Provider Integrations by type. The most common usage is to populate a dropdown or selection list in the UI.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderIntegration.getCredentialProviderIntegrationList({
    type: CredentialProviderIntegrationType.GitLab,
  });
  // TODO: Handle 'response' of type GuidStringKeyValuePairDto[]
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderIntegration.GetCredentialProviderIntegrationListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderIntegration
  .getCredentialProviderIntegrationList({ type: CredentialProviderIntegrationType.GitLab })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GuidStringKeyValuePairDto[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>type</code> | <code>[CredentialProviderIntegrationType](src/models/credential-provider-integration-type.ts)</code> | Type of Credential Provider Integration |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderIntegration.getCredentialProviderIntegrationList(request)`

- **OnSuccess**: <code>[GuidStringKeyValuePairDto](src/models/guid-string-key-value-pair-dto.ts)[]</code>
- **OnError**: throws <code>[CredentialProviderIntegration.GetCredentialProviderIntegrationListError](src/resources/credential-provider-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderIntegration.getCredentialProviderIntegrationList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GuidStringKeyValuePairDto[], CredentialProviderIntegration.GetCredentialProviderIntegrationListError&gt;</code>, with `result.value` of type <code>[GuidStringKeyValuePairDto](src/models/guid-string-key-value-pair-dto.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviderIntegrations(request?: CredentialProviderIntegration.GetCredentialProviderIntegrationsRequest, options?: RequestOptions): ApiPromise&lt;ListCredentialProviderIntegrationDtoListDto, CredentialProviderIntegration.GetCredentialProviderIntegrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Credential Provider Integrations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderIntegration.getCredentialProviderIntegrations();
  // TODO: Handle 'response' of type ListCredentialProviderIntegrationDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderIntegration.GetCredentialProviderIntegrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderIntegration.getCredentialProviderIntegrations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCredentialProviderIntegrationDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderIntegration.getCredentialProviderIntegrations(request)`

- **OnSuccess**: <code>[ListCredentialProviderIntegrationDtoListDto](src/models/list-credential-provider-integration-dto-list-dto.ts)</code>
- **OnError**: throws <code>[CredentialProviderIntegration.GetCredentialProviderIntegrationsError](src/resources/credential-provider-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderIntegration.getCredentialProviderIntegrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCredentialProviderIntegrationDtoListDto, CredentialProviderIntegration.GetCredentialProviderIntegrationsError&gt;</code>, with `result.value` of type <code>[ListCredentialProviderIntegrationDtoListDto](src/models/list-credential-provider-integration-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchCredentialProviderIntegration(request: CredentialProviderIntegration.PatchCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PatchCredentialProviderIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Credential Provider Integration identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderIntegration.patchCredentialProviderIntegration({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV1CredentialIntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderIntegration.PatchCredentialProviderIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderIntegration
  .patchCredentialProviderIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1CredentialIntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider Integration |
| <code>body?</code> | <code>[CredentialProviderIntegrationPatchDto](src/models/credential-provider-integration-patch-dto.ts)</code> | CredentialProviderIntegrationPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderIntegration.patchCredentialProviderIntegration(request)`

- **OnSuccess**: <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderIntegration.PatchCredentialProviderIntegrationError](src/resources/credential-provider-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderIntegration.patchCredentialProviderIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PatchCredentialProviderIntegrationError&gt;</code>, with `result.value` of type <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postCredentialProviderIntegration(request?: CredentialProviderIntegration.PostCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PostCredentialProviderIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Credential Provider Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderIntegration.postCredentialProviderIntegration();
  // TODO: Handle 'response' of type ApiV1CredentialIntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderIntegration.PostCredentialProviderIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderIntegration.postCredentialProviderIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1CredentialIntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1CredentialIntegrationsRequest](src/models/unions/api-v1-credential-integrations-request.ts)</code> | CredentialProviderIntegrationDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderIntegration.postCredentialProviderIntegration(request)`

- **OnSuccess**: <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderIntegration.PostCredentialProviderIntegrationError](src/resources/credential-provider-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderIntegration.postCredentialProviderIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PostCredentialProviderIntegrationError&gt;</code>, with `result.value` of type <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCredentialProviderIntegration(request?: CredentialProviderIntegration.PutCredentialProviderIntegrationRequest, options?: RequestOptions): ApiPromise&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PutCredentialProviderIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Credential Provider Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderIntegration.putCredentialProviderIntegration();
  // TODO: Handle 'response' of type ApiV1CredentialIntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderIntegration.PutCredentialProviderIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderIntegration.putCredentialProviderIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1CredentialIntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1CredentialIntegrationsRequest](src/models/unions/api-v1-credential-integrations-request.ts)</code> | CredentialProviderIntegrationDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderIntegration.putCredentialProviderIntegration(request)`

- **OnSuccess**: <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderIntegration.PutCredentialProviderIntegrationError](src/resources/credential-provider-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderIntegration.putCredentialProviderIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1CredentialIntegrationsResponse, CredentialProviderIntegration.PutCredentialProviderIntegrationError&gt;</code>, with `result.value` of type <code>[ApiV1CredentialIntegrationsResponse](src/models/unions/api-v1-credential-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CredentialProviderV2

> Source: [CredentialProviderV2](src/resources/credential-provider-v2.ts)

<details>
<summary><code>deleteCredentialProvider2(request: CredentialProviderV2.DeleteCredentialProvider2Request, options?: RequestOptions): ApiPromise&lt;undefined, CredentialProviderV2.DeleteCredentialProvider2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Credential Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.credentialProviderV2.deleteCredentialProvider2({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.DeleteCredentialProvider2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2
  .deleteCredentialProvider2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.deleteCredentialProvider2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CredentialProviderV2.DeleteCredentialProvider2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.deleteCredentialProvider2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CredentialProviderV2.DeleteCredentialProvider2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviderAuthorizationV2(request: CredentialProviderV2.GetCredentialProviderAuthorizationV2Request, options?: RequestOptions): ApiPromise&lt;undefined, CredentialProviderV2.GetCredentialProviderAuthorizationV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Credential Provider Authorization URL identified by the Credential Provider ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.credentialProviderV2.getCredentialProviderAuthorizationV2({
    id: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.GetCredentialProviderAuthorizationV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2
  .getCredentialProviderAuthorizationV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.getCredentialProviderAuthorizationV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CredentialProviderV2.GetCredentialProviderAuthorizationV2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.getCredentialProviderAuthorizationV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CredentialProviderV2.GetCredentialProviderAuthorizationV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProviderVerificationV2(request: CredentialProviderV2.GetCredentialProviderVerificationV2Request, options?: RequestOptions): ApiPromise&lt;GenericResponseDto, CredentialProviderV2.GetCredentialProviderVerificationV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify the Credential Provider will successfully return a credential.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderV2.getCredentialProviderVerificationV2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type GenericResponseDto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.GetCredentialProviderVerificationV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2
  .getCredentialProviderVerificationV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenericResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.getCredentialProviderVerificationV2(request)`

- **OnSuccess**: <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: throws <code>[CredentialProviderV2.GetCredentialProviderVerificationV2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.getCredentialProviderVerificationV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenericResponseDto, CredentialProviderV2.GetCredentialProviderVerificationV2Error&gt;</code>, with `result.value` of type <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProvider2(request: CredentialProviderV2.GetCredentialProvider2Request, options?: RequestOptions): ApiPromise&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.GetCredentialProvider2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Credential Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderV2.getCredentialProvider2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV2CredentialProvidersResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.GetCredentialProvider2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2
  .getCredentialProvider2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2CredentialProvidersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.getCredentialProvider2(request)`

- **OnSuccess**: <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderV2.GetCredentialProvider2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.getCredentialProvider2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.GetCredentialProvider2Error&gt;</code>, with `result.value` of type <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialProvidersV2(request?: CredentialProviderV2.GetCredentialProvidersV2Request, options?: RequestOptions): ApiPromise&lt;CredentialProviderV2DtoCredentialProviderListDto, CredentialProviderV2.GetCredentialProvidersV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Credential Providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderV2.getCredentialProvidersV2();
  // TODO: Handle 'response' of type CredentialProviderV2DtoCredentialProviderListDto
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.GetCredentialProvidersV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2.getCredentialProvidersV2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CredentialProviderV2DtoCredentialProviderListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.getCredentialProvidersV2(request)`

- **OnSuccess**: <code>[CredentialProviderV2DtoCredentialProviderListDto](src/models/credential-provider-v2-dto-credential-provider-list-dto.ts)</code>
- **OnError**: throws <code>[CredentialProviderV2.GetCredentialProvidersV2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.getCredentialProvidersV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CredentialProviderV2DtoCredentialProviderListDto, CredentialProviderV2.GetCredentialProvidersV2Error&gt;</code>, with `result.value` of type <code>[CredentialProviderV2DtoCredentialProviderListDto](src/models/credential-provider-v2-dto-credential-provider-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchCredentialProviderV2(request: CredentialProviderV2.PatchCredentialProviderV2Request, options?: RequestOptions): ApiPromise&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.PatchCredentialProviderV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Credential Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderV2.patchCredentialProviderV2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV2CredentialProvidersResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.PatchCredentialProviderV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2
  .patchCredentialProviderV2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2CredentialProvidersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Credential Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[CredentialProviderPatchDto](src/models/credential-provider-patch-dto.ts)</code> | CredentialProviderPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.patchCredentialProviderV2(request)`

- **OnSuccess**: <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderV2.PatchCredentialProviderV2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.patchCredentialProviderV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.PatchCredentialProviderV2Error&gt;</code>, with `result.value` of type <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postCredentialProvider2(request?: CredentialProviderV2.PostCredentialProvider2Request, options?: RequestOptions): ApiPromise&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.PostCredentialProvider2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Credential Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderV2.postCredentialProvider2();
  // TODO: Handle 'response' of type ApiV2CredentialProvidersResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.PostCredentialProvider2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2.postCredentialProvider2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2CredentialProvidersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ApiV2CredentialProvidersRequest](src/models/unions/api-v2-credential-providers-request.ts)</code> | CredentialProviderV2DTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.postCredentialProvider2(request)`

- **OnSuccess**: <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderV2.PostCredentialProvider2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.postCredentialProvider2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.PostCredentialProvider2Error&gt;</code>, with `result.value` of type <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCredentialProvider2(request?: CredentialProviderV2.PutCredentialProvider2Request, options?: RequestOptions): ApiPromise&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.PutCredentialProvider2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Credential Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentialProviderV2.putCredentialProvider2();
  // TODO: Handle 'response' of type ApiV2CredentialProvidersResponse
} catch (err) {
  // TODO: Handle 'err' of type CredentialProviderV2.PutCredentialProvider2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentialProviderV2.putCredentialProvider2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2CredentialProvidersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ApiV2CredentialProvidersRequest](src/models/unions/api-v2-credential-providers-request.ts)</code> | CredentialProviderV2DTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentialProviderV2.putCredentialProvider2(request)`

- **OnSuccess**: <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: throws <code>[CredentialProviderV2.PutCredentialProvider2Error](src/resources/credential-provider-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentialProviderV2.putCredentialProvider2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2CredentialProvidersResponse, CredentialProviderV2.PutCredentialProvider2Error&gt;</code>, with `result.value` of type <code>[ApiV2CredentialProvidersResponse](src/models/unions/api-v2-credential-providers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Credentials

> Source: [Credentials](src/resources/credentials.ts)

<details>
<summary><code>edgeApiGetCredentials(request?: Credentials.EdgeApiGetCredentialsRequest, options?: RequestOptions): ApiPromise&lt;CredentialsResponse, Credentials.EdgeApiGetCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves credentials for a Client Workload based on configured Access Policies

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credentials.edgeApiGetCredentials();
  // TODO: Handle 'response' of type CredentialsResponse
} catch (err) {
  // TODO: Handle 'err' of type Credentials.EdgeApiGetCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credentials.edgeApiGetCredentials().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CredentialsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | The Resource Set ID of the Access Policy to be used for this credential request. If not specified, the default Resource Set will be used. |
| <code>body?</code> | <code>[CredentialsRequest](src/models/credentials-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credentials.edgeApiGetCredentials(request)`

- **OnSuccess**: <code>[CredentialsResponse](src/models/credentials-response.ts)</code>
- **OnError**: throws <code>[Credentials.EdgeApiGetCredentialsError](src/resources/credentials.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.credentials.edgeApiGetCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CredentialsResponse, Credentials.EdgeApiGetCredentialsError&gt;</code>, with `result.value` of type <code>[CredentialsResponse](src/models/credentials-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DiscoveryIntegration

> Source: [DiscoveryIntegration](src/resources/discovery-integration.ts)

<details>
<summary><code>deleteDiscoveryIntegration(request: DiscoveryIntegration.DeleteDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, DiscoveryIntegration.DeleteDiscoveryIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an Integration as identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.discoveryIntegration.deleteDiscoveryIntegration({
    id: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type DiscoveryIntegration.DeleteDiscoveryIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discoveryIntegration
  .deleteDiscoveryIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discoveryIntegration.deleteDiscoveryIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DiscoveryIntegration.DeleteDiscoveryIntegrationError](src/resources/discovery-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discoveryIntegration.deleteDiscoveryIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DiscoveryIntegration.DeleteDiscoveryIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDiscoveryIntegration(request: DiscoveryIntegration.GetDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise&lt;DiscoveryIntegrationDto, DiscoveryIntegration.GetDiscoveryIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discoveryIntegration.getDiscoveryIntegration({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type DiscoveryIntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type DiscoveryIntegration.GetDiscoveryIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discoveryIntegration
  .getDiscoveryIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DiscoveryIntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discoveryIntegration.getDiscoveryIntegration(request)`

- **OnSuccess**: <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: throws <code>[DiscoveryIntegration.GetDiscoveryIntegrationError](src/resources/discovery-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discoveryIntegration.getDiscoveryIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DiscoveryIntegrationDto, DiscoveryIntegration.GetDiscoveryIntegrationError&gt;</code>, with `result.value` of type <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDiscoveryIntegrations(request?: DiscoveryIntegration.GetDiscoveryIntegrationsRequest, options?: RequestOptions): ApiPromise&lt;DiscoveryIntegrationListDto, DiscoveryIntegration.GetDiscoveryIntegrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Integrations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discoveryIntegration.getDiscoveryIntegrations();
  // TODO: Handle 'response' of type DiscoveryIntegrationListDto
} catch (err) {
  // TODO: Handle 'err' of type DiscoveryIntegration.GetDiscoveryIntegrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discoveryIntegration.getDiscoveryIntegrations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DiscoveryIntegrationListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discoveryIntegration.getDiscoveryIntegrations(request)`

- **OnSuccess**: <code>[DiscoveryIntegrationListDto](src/models/discovery-integration-list-dto.ts)</code>
- **OnError**: throws <code>[DiscoveryIntegration.GetDiscoveryIntegrationsError](src/resources/discovery-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discoveryIntegration.getDiscoveryIntegrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DiscoveryIntegrationListDto, DiscoveryIntegration.GetDiscoveryIntegrationsError&gt;</code>, with `result.value` of type <code>[DiscoveryIntegrationListDto](src/models/discovery-integration-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchDiscoveryIntegration(request: DiscoveryIntegration.PatchDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise&lt;DiscoveryIntegrationDto, DiscoveryIntegration.PatchDiscoveryIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch an Integration as identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discoveryIntegration.patchDiscoveryIntegration({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type DiscoveryIntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type DiscoveryIntegration.PatchDiscoveryIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discoveryIntegration
  .patchDiscoveryIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DiscoveryIntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |
| <code>body?</code> | <code>[DiscoveryIntegrationPatchDto](src/models/discovery-integration-patch-dto.ts)</code> | DiscoveryIntegrationPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discoveryIntegration.patchDiscoveryIntegration(request)`

- **OnSuccess**: <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: throws <code>[DiscoveryIntegration.PatchDiscoveryIntegrationError](src/resources/discovery-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discoveryIntegration.patchDiscoveryIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DiscoveryIntegrationDto, DiscoveryIntegration.PatchDiscoveryIntegrationError&gt;</code>, with `result.value` of type <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postDiscoveryIntegration(request?: DiscoveryIntegration.PostDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise&lt;DiscoveryIntegrationDto, DiscoveryIntegration.PostDiscoveryIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discoveryIntegration.postDiscoveryIntegration();
  // TODO: Handle 'response' of type DiscoveryIntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type DiscoveryIntegration.PostDiscoveryIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discoveryIntegration.postDiscoveryIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DiscoveryIntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code> | DiscoveryIntegrationDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discoveryIntegration.postDiscoveryIntegration(request)`

- **OnSuccess**: <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: throws <code>[DiscoveryIntegration.PostDiscoveryIntegrationError](src/resources/discovery-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discoveryIntegration.postDiscoveryIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DiscoveryIntegrationDto, DiscoveryIntegration.PostDiscoveryIntegrationError&gt;</code>, with `result.value` of type <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDiscoveryIntegration(request?: DiscoveryIntegration.PutDiscoveryIntegrationRequest, options?: RequestOptions): ApiPromise&lt;DiscoveryIntegrationDto, DiscoveryIntegration.PutDiscoveryIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discoveryIntegration.putDiscoveryIntegration();
  // TODO: Handle 'response' of type DiscoveryIntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type DiscoveryIntegration.PutDiscoveryIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discoveryIntegration.putDiscoveryIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DiscoveryIntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code> | DiscoveryIntegrationDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discoveryIntegration.putDiscoveryIntegration(request)`

- **OnSuccess**: <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: throws <code>[DiscoveryIntegration.PutDiscoveryIntegrationError](src/resources/discovery-integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discoveryIntegration.putDiscoveryIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DiscoveryIntegrationDto, DiscoveryIntegration.PutDiscoveryIntegrationError&gt;</code>, with `result.value` of type <code>[DiscoveryIntegrationDto](src/models/discovery-integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DiscoveryServerWorkloadDraft

> Source: [DiscoveryServerWorkloadDraft](src/resources/discovery-server-workload-draft.ts)

<details>
<summary><code>getApiAlphaServerWorkloadDraftsById(request: DiscoveryServerWorkloadDraft.GetApiAlphaServerWorkloadDraftsByIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.discoveryServerWorkloadDraft.getApiAlphaServerWorkloadDraftsById({
    id: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discoveryServerWorkloadDraft
  .getApiAlphaServerWorkloadDraftsById({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discoveryServerWorkloadDraft.getApiAlphaServerWorkloadDraftsById(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.discoveryServerWorkloadDraft.getApiAlphaServerWorkloadDraftsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Health

> Source: [Health](src/resources/health.ts)

<details>
<summary><code>getHealth(options?: RequestOptions): ApiPromise&lt;HealthDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the health of the Aembit Cloud API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.health.getHealth();
  // TODO: Handle 'response' of type HealthDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.health.getHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HealthDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.health.getHealth()`

- **OnSuccess**: <code>[HealthDto](src/models/health-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.health.getHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HealthDto, ApiError&gt;</code>, with `result.value` of type <code>[HealthDto](src/models/health-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## IntegrationApi

> Source: [IntegrationApi](src/resources/integration-api.ts)

<details>
<summary><code>deleteIntegration(request: IntegrationApi.DeleteIntegrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, IntegrationApi.DeleteIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an Integration as identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.integrationApi.deleteIntegration({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type IntegrationApi.DeleteIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationApi
  .deleteIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationApi.deleteIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IntegrationApi.DeleteIntegrationError](src/resources/integration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationApi.deleteIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IntegrationApi.DeleteIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegration(request: IntegrationApi.GetIntegrationRequest, options?: RequestOptions): ApiPromise&lt;IntegrationDto, IntegrationApi.GetIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationApi.getIntegration({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type IntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type IntegrationApi.GetIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationApi
  .getIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationApi.getIntegration(request)`

- **OnSuccess**: <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: throws <code>[IntegrationApi.GetIntegrationError](src/resources/integration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationApi.getIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationDto, IntegrationApi.GetIntegrationError&gt;</code>, with `result.value` of type <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegrations(request?: IntegrationApi.GetIntegrationsRequest, options?: RequestOptions): ApiPromise&lt;IntegrationDtoIntegrationListDto, IntegrationApi.GetIntegrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Integrations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationApi.getIntegrations();
  // TODO: Handle 'response' of type IntegrationDtoIntegrationListDto
} catch (err) {
  // TODO: Handle 'err' of type IntegrationApi.GetIntegrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationApi.getIntegrations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationDtoIntegrationListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationApi.getIntegrations(request)`

- **OnSuccess**: <code>[IntegrationDtoIntegrationListDto](src/models/integration-dto-integration-list-dto.ts)</code>
- **OnError**: throws <code>[IntegrationApi.GetIntegrationsError](src/resources/integration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationApi.getIntegrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationDtoIntegrationListDto, IntegrationApi.GetIntegrationsError&gt;</code>, with `result.value` of type <code>[IntegrationDtoIntegrationListDto](src/models/integration-dto-integration-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchIntegration(request: IntegrationApi.PatchIntegrationRequest, options?: RequestOptions): ApiPromise&lt;IntegrationDto, IntegrationApi.PatchIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch an Integration as identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationApi.patchIntegration({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type IntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type IntegrationApi.PatchIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationApi
  .patchIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[IntegrationPatchDto](src/models/integration-patch-dto.ts)</code> | IntegrationPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationApi.patchIntegration(request)`

- **OnSuccess**: <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: throws <code>[IntegrationApi.PatchIntegrationError](src/resources/integration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationApi.patchIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationDto, IntegrationApi.PatchIntegrationError&gt;</code>, with `result.value` of type <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postIntegration(request?: IntegrationApi.PostIntegrationRequest, options?: RequestOptions): ApiPromise&lt;IntegrationDto, IntegrationApi.PostIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationApi.postIntegration();
  // TODO: Handle 'response' of type IntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type IntegrationApi.PostIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationApi.postIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[IntegrationDto](src/models/integration-dto.ts)</code> | IntegrationDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationApi.postIntegration(request)`

- **OnSuccess**: <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: throws <code>[IntegrationApi.PostIntegrationError](src/resources/integration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationApi.postIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationDto, IntegrationApi.PostIntegrationError&gt;</code>, with `result.value` of type <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putIntegration(request?: IntegrationApi.PutIntegrationRequest, options?: RequestOptions): ApiPromise&lt;IntegrationDto, IntegrationApi.PutIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationApi.putIntegration();
  // TODO: Handle 'response' of type IntegrationDto
} catch (err) {
  // TODO: Handle 'err' of type IntegrationApi.PutIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationApi.putIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[IntegrationDto](src/models/integration-dto.ts)</code> | IntegrationDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationApi.putIntegration(request)`

- **OnSuccess**: <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: throws <code>[IntegrationApi.PutIntegrationError](src/resources/integration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationApi.putIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationDto, IntegrationApi.PutIntegrationError&gt;</code>, with `result.value` of type <code>[IntegrationDto](src/models/integration-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## IntegrationV2

> Source: [IntegrationV2](src/resources/integration-v2.ts)

<details>
<summary><code>deleteIntegration2(request: IntegrationV2.DeleteIntegration2Request, options?: RequestOptions): ApiPromise&lt;undefined, IntegrationV2.DeleteIntegration2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an Integration as identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.integrationV2.deleteIntegration2({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type IntegrationV2.DeleteIntegration2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationV2
  .deleteIntegration2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationV2.deleteIntegration2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IntegrationV2.DeleteIntegration2Error](src/resources/integration-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationV2.deleteIntegration2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IntegrationV2.DeleteIntegration2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegration2(request: IntegrationV2.GetIntegration2Request, options?: RequestOptions): ApiPromise&lt;ApiV2IntegrationsResponse, IntegrationV2.GetIntegration2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationV2.getIntegration2({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ApiV2IntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type IntegrationV2.GetIntegration2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationV2
  .getIntegration2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2IntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationV2.getIntegration2(request)`

- **OnSuccess**: <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: throws <code>[IntegrationV2.GetIntegration2Error](src/resources/integration-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationV2.getIntegration2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2IntegrationsResponse, IntegrationV2.GetIntegration2Error&gt;</code>, with `result.value` of type <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegrations2(request?: IntegrationV2.GetIntegrations2Request, options?: RequestOptions): ApiPromise&lt;IntegrationV2DtoIntegrationListDto, IntegrationV2.GetIntegrations2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Integrations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationV2.getIntegrations2();
  // TODO: Handle 'response' of type IntegrationV2DtoIntegrationListDto
} catch (err) {
  // TODO: Handle 'err' of type IntegrationV2.GetIntegrations2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationV2.getIntegrations2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationV2DtoIntegrationListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationV2.getIntegrations2(request)`

- **OnSuccess**: <code>[IntegrationV2DtoIntegrationListDto](src/models/integration-v2-dto-integration-list-dto.ts)</code>
- **OnError**: throws <code>[IntegrationV2.GetIntegrations2Error](src/resources/integration-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationV2.getIntegrations2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationV2DtoIntegrationListDto, IntegrationV2.GetIntegrations2Error&gt;</code>, with `result.value` of type <code>[IntegrationV2DtoIntegrationListDto](src/models/integration-v2-dto-integration-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchIntegration2(request: IntegrationV2.PatchIntegration2Request, options?: RequestOptions): ApiPromise&lt;ApiV2IntegrationsResponse, IntegrationV2.PatchIntegration2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch an Integration as identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationV2.patchIntegration2({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV2IntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type IntegrationV2.PatchIntegration2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationV2
  .patchIntegration2({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2IntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Integration |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[IntegrationPatchDto](src/models/integration-patch-dto.ts)</code> | IntegrationPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationV2.patchIntegration2(request)`

- **OnSuccess**: <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: throws <code>[IntegrationV2.PatchIntegration2Error](src/resources/integration-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationV2.patchIntegration2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2IntegrationsResponse, IntegrationV2.PatchIntegration2Error&gt;</code>, with `result.value` of type <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postIntegration2(request?: IntegrationV2.PostIntegration2Request, options?: RequestOptions): ApiPromise&lt;ApiV2IntegrationsResponse, IntegrationV2.PostIntegration2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationV2.postIntegration2();
  // TODO: Handle 'response' of type ApiV2IntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type IntegrationV2.PostIntegration2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationV2.postIntegration2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2IntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ApiV2IntegrationsRequest](src/models/unions/api-v2-integrations-request.ts)</code> | IntegrationV2DTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationV2.postIntegration2(request)`

- **OnSuccess**: <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: throws <code>[IntegrationV2.PostIntegration2Error](src/resources/integration-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationV2.postIntegration2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2IntegrationsResponse, IntegrationV2.PostIntegration2Error&gt;</code>, with `result.value` of type <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putIntegration2(request?: IntegrationV2.PutIntegration2Request, options?: RequestOptions): ApiPromise&lt;ApiV2IntegrationsResponse, IntegrationV2.PutIntegration2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationV2.putIntegration2();
  // TODO: Handle 'response' of type ApiV2IntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type IntegrationV2.PutIntegration2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationV2.putIntegration2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV2IntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ApiV2IntegrationsRequest](src/models/unions/api-v2-integrations-request.ts)</code> | IntegrationV2DTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationV2.putIntegration2(request)`

- **OnSuccess**: <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: throws <code>[IntegrationV2.PutIntegration2Error](src/resources/integration-v2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationV2.putIntegration2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV2IntegrationsResponse, IntegrationV2.PutIntegration2Error&gt;</code>, with `result.value` of type <code>[ApiV2IntegrationsResponse](src/models/unions/api-v2-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LogStreamApi

> Source: [LogStreamApi](src/resources/log-stream-api.ts)

<details>
<summary><code>deleteLogStream(request: LogStreamApi.DeleteLogStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, LogStreamApi.DeleteLogStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Log Stream identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logStreamApi.deleteLogStream({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.DeleteLogStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi
  .deleteLogStream({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Log Stream |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.deleteLogStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogStreamApi.DeleteLogStreamError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.deleteLogStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogStreamApi.DeleteLogStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogStream(request: LogStreamApi.GetLogStreamRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LogStreamsResponse, LogStreamApi.GetLogStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Log Stream identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logStreamApi.getLogStream({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ApiV1LogStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.GetLogStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi
  .getLogStream({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LogStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Log Stream |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.getLogStream(request)`

- **OnSuccess**: <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: throws <code>[LogStreamApi.GetLogStreamError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.getLogStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LogStreamsResponse, LogStreamApi.GetLogStreamError&gt;</code>, with `result.value` of type <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogStreams(request?: LogStreamApi.GetLogStreamsRequest, options?: RequestOptions): ApiPromise&lt;LogStreamListDto, LogStreamApi.GetLogStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Log Streams.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logStreamApi.getLogStreams();
  // TODO: Handle 'response' of type LogStreamListDto
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.GetLogStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi.getLogStreams().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LogStreamListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.getLogStreams(request)`

- **OnSuccess**: <code>[LogStreamListDto](src/models/log-stream-list-dto.ts)</code>
- **OnError**: throws <code>[LogStreamApi.GetLogStreamsError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.getLogStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LogStreamListDto, LogStreamApi.GetLogStreamsError&gt;</code>, with `result.value` of type <code>[LogStreamListDto](src/models/log-stream-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchLogStream(request: LogStreamApi.PatchLogStreamRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LogStreamsResponse, LogStreamApi.PatchLogStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Log Stream identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logStreamApi.patchLogStream({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ApiV1LogStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.PatchLogStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi
  .patchLogStream({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LogStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Log Stream |
| <code>body?</code> | <code>[LogStreamPatchDto](src/models/log-stream-patch-dto.ts)</code> | LogStreamPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.patchLogStream(request)`

- **OnSuccess**: <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: throws <code>[LogStreamApi.PatchLogStreamError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.patchLogStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LogStreamsResponse, LogStreamApi.PatchLogStreamError&gt;</code>, with `result.value` of type <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postLogStream(request?: LogStreamApi.PostLogStreamRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LogStreamsResponse, LogStreamApi.PostLogStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Log Stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logStreamApi.postLogStream();
  // TODO: Handle 'response' of type ApiV1LogStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.PostLogStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi.postLogStream().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LogStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1LogStreamsRequest](src/models/unions/api-v1-log-streams-request.ts)</code> | LogStreamDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.postLogStream(request)`

- **OnSuccess**: <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: throws <code>[LogStreamApi.PostLogStreamError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.postLogStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LogStreamsResponse, LogStreamApi.PostLogStreamError&gt;</code>, with `result.value` of type <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLogStream(request?: LogStreamApi.PutLogStreamRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LogStreamsResponse, LogStreamApi.PutLogStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Log Stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logStreamApi.putLogStream();
  // TODO: Handle 'response' of type ApiV1LogStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.PutLogStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi.putLogStream().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LogStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1LogStreamsRequest](src/models/unions/api-v1-log-streams-request.ts)</code> | LogStreamDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.putLogStream(request)`

- **OnSuccess**: <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: throws <code>[LogStreamApi.PutLogStreamError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.putLogStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LogStreamsResponse, LogStreamApi.PutLogStreamError&gt;</code>, with `result.value` of type <code>[ApiV1LogStreamsResponse](src/models/unions/api-v1-log-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MfaSignOnPolicy

> Source: [MfaSignOnPolicy](src/resources/mfa-sign-on-policy.ts)

<details>
<summary><code>putMfaSignonPolicy(request?: MfaSignOnPolicy.PutMfaSignonPolicyRequest, options?: RequestOptions): ApiPromise&lt;MfaSignInPolicyDto, MfaSignOnPolicy.PutMfaSignonPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a MFA SignOn Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mfaSignOnPolicy.putMfaSignonPolicy();
  // TODO: Handle 'response' of type MfaSignInPolicyDto
} catch (err) {
  // TODO: Handle 'err' of type MfaSignOnPolicy.PutMfaSignonPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mfaSignOnPolicy.putMfaSignonPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MfaSignInPolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MfaSignInPolicyDto](src/models/mfa-sign-in-policy-dto.ts)</code> | MFASignInPolicyDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mfaSignOnPolicy.putMfaSignonPolicy(request)`

- **OnSuccess**: <code>[MfaSignInPolicyDto](src/models/mfa-sign-in-policy-dto.ts)</code>
- **OnError**: throws <code>[MfaSignOnPolicy.PutMfaSignonPolicyError](src/resources/mfa-sign-on-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mfaSignOnPolicy.putMfaSignonPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MfaSignInPolicyDto, MfaSignOnPolicy.PutMfaSignonPolicyError&gt;</code>, with `result.value` of type <code>[MfaSignInPolicyDto](src/models/mfa-sign-in-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policy

> Source: [Policy](src/resources/policy.ts)

<details>
<summary><code>getComplianceSettings2(options?: RequestOptions): ApiPromise&lt;SettingDto[], Policy.GetComplianceSettings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets global compliance settings which control the rules for creating access policy and other entities

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.getComplianceSettings2();
  // TODO: Handle 'response' of type SettingDto[]
} catch (err) {
  // TODO: Handle 'err' of type Policy.GetComplianceSettings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.getComplianceSettings2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettingDto[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.getComplianceSettings2()`

- **OnSuccess**: <code>[SettingDto](src/models/setting-dto.ts)[]</code>
- **OnError**: throws <code>[Policy.GetComplianceSettings2Error](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.getComplianceSettings2().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettingDto[], Policy.GetComplianceSettings2Error&gt;</code>, with `result.value` of type <code>[SettingDto](src/models/setting-dto.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComplianceSetting2(request?: Policy.UpdateComplianceSetting2Request, options?: RequestOptions): ApiPromise&lt;SettingDto, Policy.UpdateComplianceSetting2Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.updateComplianceSetting2();
  // TODO: Handle 'response' of type SettingDto
} catch (err) {
  // TODO: Handle 'err' of type Policy.UpdateComplianceSetting2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.updateComplianceSetting2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettingDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SettingDto](src/models/setting-dto.ts)</code> | SettingDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.updateComplianceSetting2(request)`

- **OnSuccess**: <code>[SettingDto](src/models/setting-dto.ts)</code>
- **OnError**: throws <code>[Policy.UpdateComplianceSetting2Error](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.updateComplianceSetting2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettingDto, Policy.UpdateComplianceSetting2Error&gt;</code>, with `result.value` of type <code>[SettingDto](src/models/setting-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourceSet

> Source: [ResourceSet](src/resources/resource-set.ts)

<details>
<summary><code>deleteResourceSetIntegration(request: ResourceSet.DeleteResourceSetIntegrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourceSet.DeleteResourceSetIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Resource Set identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceSet.deleteResourceSetIntegration({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type ResourceSet.DeleteResourceSetIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceSet
  .deleteResourceSetIntegration({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Resource Set |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceSet.deleteResourceSetIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourceSet.DeleteResourceSetIntegrationError](src/resources/resource-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceSet.deleteResourceSetIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourceSet.DeleteResourceSetIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceSet(request: ResourceSet.GetResourceSetRequest, options?: RequestOptions): ApiPromise&lt;ResourceSetDto, ResourceSet.GetResourceSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Resource Set identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceSet.getResourceSet({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ResourceSetDto
} catch (err) {
  // TODO: Handle 'err' of type ResourceSet.GetResourceSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceSet
  .getResourceSet({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceSetDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Resource Set |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceSet.getResourceSet(request)`

- **OnSuccess**: <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: throws <code>[ResourceSet.GetResourceSetError](src/resources/resource-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceSet.getResourceSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceSetDto, ResourceSet.GetResourceSetError&gt;</code>, with `result.value` of type <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceSets(request?: ResourceSet.GetResourceSetsRequest, options?: RequestOptions): ApiPromise&lt;ResourceSetDtoListDto, ResourceSet.GetResourceSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Resource Sets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceSet.getResourceSets();
  // TODO: Handle 'response' of type ResourceSetDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type ResourceSet.GetResourceSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceSet.getResourceSets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceSetDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceSet.getResourceSets(request)`

- **OnSuccess**: <code>[ResourceSetDtoListDto](src/models/resource-set-dto-list-dto.ts)</code>
- **OnError**: throws <code>[ResourceSet.GetResourceSetsError](src/resources/resource-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceSet.getResourceSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceSetDtoListDto, ResourceSet.GetResourceSetsError&gt;</code>, with `result.value` of type <code>[ResourceSetDtoListDto](src/models/resource-set-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchResourceSet(request: ResourceSet.PatchResourceSetRequest, options?: RequestOptions): ApiPromise&lt;ResourceSetDto, ResourceSet.PatchResourceSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Resource Set identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceSet.patchResourceSet({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ResourceSetDto
} catch (err) {
  // TODO: Handle 'err' of type ResourceSet.PatchResourceSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceSet
  .patchResourceSet({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceSetDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Resource Set |
| <code>body?</code> | <code>[ResourceSetPatchDto](src/models/resource-set-patch-dto.ts)</code> | ResourceSetPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceSet.patchResourceSet(request)`

- **OnSuccess**: <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: throws <code>[ResourceSet.PatchResourceSetError](src/resources/resource-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceSet.patchResourceSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceSetDto, ResourceSet.PatchResourceSetError&gt;</code>, with `result.value` of type <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postResourceSet(request?: ResourceSet.PostResourceSetRequest, options?: RequestOptions): ApiPromise&lt;ResourceSetDto, ResourceSet.PostResourceSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Resource Set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceSet.postResourceSet();
  // TODO: Handle 'response' of type ResourceSetDto
} catch (err) {
  // TODO: Handle 'err' of type ResourceSet.PostResourceSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceSet.postResourceSet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceSetDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code> | ResourceSetDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceSet.postResourceSet(request)`

- **OnSuccess**: <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: throws <code>[ResourceSet.PostResourceSetError](src/resources/resource-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceSet.postResourceSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceSetDto, ResourceSet.PostResourceSetError&gt;</code>, with `result.value` of type <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourceSet(request?: ResourceSet.PutResourceSetRequest, options?: RequestOptions): ApiPromise&lt;ResourceSetDto, ResourceSet.PutResourceSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Resource Set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceSet.putResourceSet();
  // TODO: Handle 'response' of type ResourceSetDto
} catch (err) {
  // TODO: Handle 'err' of type ResourceSet.PutResourceSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceSet.putResourceSet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceSetDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code> | ResourceSetDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceSet.putResourceSet(request)`

- **OnSuccess**: <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: throws <code>[ResourceSet.PutResourceSetError](src/resources/resource-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceSet.putResourceSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceSetDto, ResourceSet.PutResourceSetError&gt;</code>, with `result.value` of type <code>[ResourceSetDto](src/models/resource-set-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Role

> Source: [Role](src/resources/role.ts)

<details>
<summary><code>deleteRole(request: Role.DeleteRoleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Role.DeleteRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Role identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.role.deleteRole({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type Role.DeleteRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.deleteRole({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Role |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.deleteRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Role.DeleteRoleError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.deleteRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Role.DeleteRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRole(request: Role.GetRoleRequest, options?: RequestOptions): ApiPromise&lt;RoleDto, Role.GetRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Role identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.role.getRole({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type RoleDto
} catch (err) {
  // TODO: Handle 'err' of type Role.GetRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.getRole({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoleDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Role |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.getRole(request)`

- **OnSuccess**: <code>[RoleDto](src/models/role-dto.ts)</code>
- **OnError**: throws <code>[Role.GetRoleError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.getRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoleDto, Role.GetRoleError&gt;</code>, with `result.value` of type <code>[RoleDto](src/models/role-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoles(request?: Role.GetRolesRequest, options?: RequestOptions): ApiPromise&lt;RoleListDto, Role.GetRolesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Roles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.role.getRoles();
  // TODO: Handle 'response' of type RoleListDto
} catch (err) {
  // TODO: Handle 'err' of type Role.GetRolesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.getRoles().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoleListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.getRoles(request)`

- **OnSuccess**: <code>[RoleListDto](src/models/role-list-dto.ts)</code>
- **OnError**: throws <code>[Role.GetRolesError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.getRoles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoleListDto, Role.GetRolesError&gt;</code>, with `result.value` of type <code>[RoleListDto](src/models/role-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchRole(request: Role.PatchRoleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Role.PatchRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Role identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.role.patchRole({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type Role.PatchRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.patchRole({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Role |
| <code>body?</code> | <code>[RolePatchDto](src/models/role-patch-dto.ts)</code> | RolePatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.patchRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Role.PatchRoleError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.patchRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Role.PatchRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postRole(request?: Role.PostRoleRequest, options?: RequestOptions): ApiPromise&lt;RoleDto, Role.PostRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new Role.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.role.postRole();
  // TODO: Handle 'response' of type RoleDto
} catch (err) {
  // TODO: Handle 'err' of type Role.PostRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.postRole().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoleDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RoleDto](src/models/role-dto.ts)</code> | RoleDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.postRole(request)`

- **OnSuccess**: <code>[RoleDto](src/models/role-dto.ts)</code>
- **OnError**: throws <code>[Role.PostRoleError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.postRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoleDto, Role.PostRoleError&gt;</code>, with `result.value` of type <code>[RoleDto](src/models/role-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRole(request?: Role.PutRoleRequest, options?: RequestOptions): ApiPromise&lt;RoleDto, Role.PutRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Role.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.role.putRole();
  // TODO: Handle 'response' of type RoleDto
} catch (err) {
  // TODO: Handle 'err' of type Role.PutRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.putRole().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoleDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RoleDto](src/models/role-dto.ts)</code> | RoleDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.putRole(request)`

- **OnSuccess**: <code>[RoleDto](src/models/role-dto.ts)</code>
- **OnError**: throws <code>[Role.PutRoleError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.putRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoleDto, Role.PutRoleError&gt;</code>, with `result.value` of type <code>[RoleDto](src/models/role-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Routing

> Source: [Routing](src/resources/routing.ts)

<details>
<summary><code>getRouting(request: Routing.GetRoutingRequest, options?: RequestOptions): ApiPromise&lt;RoutingDto, Routing.GetRoutingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Routing identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routing.getRouting({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type RoutingDto
} catch (err) {
  // TODO: Handle 'err' of type Routing.GetRoutingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routing.getRouting({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoutingDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Routing |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routing.getRouting(request)`

- **OnSuccess**: <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: throws <code>[Routing.GetRoutingError](src/resources/routing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routing.getRouting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoutingDto, Routing.GetRoutingError&gt;</code>, with `result.value` of type <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoutings(request?: Routing.GetRoutingsRequest, options?: RequestOptions): ApiPromise&lt;RoutingDtoListDto, Routing.GetRoutingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Routings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routing.getRoutings();
  // TODO: Handle 'response' of type RoutingDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type Routing.GetRoutingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routing.getRoutings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoutingDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routing.getRoutings(request)`

- **OnSuccess**: <code>[RoutingDtoListDto](src/models/routing-dto-list-dto.ts)</code>
- **OnError**: throws <code>[Routing.GetRoutingsError](src/resources/routing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routing.getRoutings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoutingDtoListDto, Routing.GetRoutingsError&gt;</code>, with `result.value` of type <code>[RoutingDtoListDto](src/models/routing-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchRouting(request: Routing.PatchRoutingRequest, options?: RequestOptions): ApiPromise&lt;RoutingDto, Routing.PatchRoutingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Routing identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routing.patchRouting({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type RoutingDto
} catch (err) {
  // TODO: Handle 'err' of type Routing.PatchRoutingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routing
  .patchRouting({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoutingDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Routing |
| <code>body?</code> | <code>[RoutingPatchDto](src/models/routing-patch-dto.ts)</code> | RoutingPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routing.patchRouting(request)`

- **OnSuccess**: <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: throws <code>[Routing.PatchRoutingError](src/resources/routing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routing.patchRouting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoutingDto, Routing.PatchRoutingError&gt;</code>, with `result.value` of type <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postRouting(request?: Routing.PostRoutingRequest, options?: RequestOptions): ApiPromise&lt;RoutingDto, Routing.PostRoutingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Routing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routing.postRouting();
  // TODO: Handle 'response' of type RoutingDto
} catch (err) {
  // TODO: Handle 'err' of type Routing.PostRoutingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routing.postRouting().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoutingDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RoutingDto](src/models/routing-dto.ts)</code> | RoutingDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routing.postRouting(request)`

- **OnSuccess**: <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: throws <code>[Routing.PostRoutingError](src/resources/routing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routing.postRouting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoutingDto, Routing.PostRoutingError&gt;</code>, with `result.value` of type <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRouting(request?: Routing.PutRoutingRequest, options?: RequestOptions): ApiPromise&lt;RoutingDto, Routing.PutRoutingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Routing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routing.putRouting();
  // TODO: Handle 'response' of type RoutingDto
} catch (err) {
  // TODO: Handle 'err' of type Routing.PutRoutingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routing.putRouting().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RoutingDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RoutingDto](src/models/routing-dto.ts)</code> | RoutingDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routing.putRouting(request)`

- **OnSuccess**: <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: throws <code>[Routing.PutRoutingError](src/resources/routing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routing.putRouting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RoutingDto, Routing.PutRoutingError&gt;</code>, with `result.value` of type <code>[RoutingDto](src/models/routing-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ServerWorkload

> Source: [ServerWorkload](src/resources/server-workload.ts)

<details>
<summary><code>deleteServerWorkload(request: ServerWorkload.DeleteServerWorkloadRequest, options?: RequestOptions): ApiPromise&lt;undefined, ServerWorkload.DeleteServerWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Server Workload identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serverWorkload.deleteServerWorkload({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type ServerWorkload.DeleteServerWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverWorkload
  .deleteServerWorkload({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Server Workload |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverWorkload.deleteServerWorkload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServerWorkload.DeleteServerWorkloadError](src/resources/server-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverWorkload.deleteServerWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServerWorkload.DeleteServerWorkloadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServerWorkload(request: ServerWorkload.GetServerWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ServerWorkloadExternalDto, ServerWorkload.GetServerWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Server Workload identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serverWorkload.getServerWorkload({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ServerWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ServerWorkload.GetServerWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverWorkload
  .getServerWorkload({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ServerWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Server Workload |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverWorkload.getServerWorkload(request)`

- **OnSuccess**: <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ServerWorkload.GetServerWorkloadError](src/resources/server-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverWorkload.getServerWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ServerWorkloadExternalDto, ServerWorkload.GetServerWorkloadError&gt;</code>, with `result.value` of type <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServerWorkloads(request?: ServerWorkload.GetServerWorkloadsRequest, options?: RequestOptions): ApiPromise&lt;ServerWorkloadListDto, ServerWorkload.GetServerWorkloadsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Server Workloads.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serverWorkload.getServerWorkloads();
  // TODO: Handle 'response' of type ServerWorkloadListDto
} catch (err) {
  // TODO: Handle 'err' of type ServerWorkload.GetServerWorkloadsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverWorkload.getServerWorkloads().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ServerWorkloadListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverWorkload.getServerWorkloads(request)`

- **OnSuccess**: <code>[ServerWorkloadListDto](src/models/server-workload-list-dto.ts)</code>
- **OnError**: throws <code>[ServerWorkload.GetServerWorkloadsError](src/resources/server-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverWorkload.getServerWorkloads(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ServerWorkloadListDto, ServerWorkload.GetServerWorkloadsError&gt;</code>, with `result.value` of type <code>[ServerWorkloadListDto](src/models/server-workload-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchServerWorkload(request: ServerWorkload.PatchServerWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ServerWorkloadExternalDto, ServerWorkload.PatchServerWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Server Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serverWorkload.patchServerWorkload({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ServerWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ServerWorkload.PatchServerWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverWorkload
  .patchServerWorkload({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ServerWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Server Workload |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[EntityPatchDto](src/models/entity-patch-dto.ts)</code> | EntityPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverWorkload.patchServerWorkload(request)`

- **OnSuccess**: <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ServerWorkload.PatchServerWorkloadError](src/resources/server-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverWorkload.patchServerWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ServerWorkloadExternalDto, ServerWorkload.PatchServerWorkloadError&gt;</code>, with `result.value` of type <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postServerWorkload(request?: ServerWorkload.PostServerWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ServerWorkloadExternalDto, ServerWorkload.PostServerWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Server Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serverWorkload.postServerWorkload();
  // TODO: Handle 'response' of type ServerWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ServerWorkload.PostServerWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverWorkload.postServerWorkload().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ServerWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code> | ServerWorkloadExternalDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverWorkload.postServerWorkload(request)`

- **OnSuccess**: <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ServerWorkload.PostServerWorkloadError](src/resources/server-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverWorkload.postServerWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ServerWorkloadExternalDto, ServerWorkload.PostServerWorkloadError&gt;</code>, with `result.value` of type <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putServerWorkload(request?: ServerWorkload.PutServerWorkloadRequest, options?: RequestOptions): ApiPromise&lt;ServerWorkloadExternalDto, ServerWorkload.PutServerWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Server Workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serverWorkload.putServerWorkload();
  // TODO: Handle 'response' of type ServerWorkloadExternalDto
} catch (err) {
  // TODO: Handle 'err' of type ServerWorkload.PutServerWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverWorkload.putServerWorkload().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ServerWorkloadExternalDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code> | ServerWorkloadExternalDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverWorkload.putServerWorkload(request)`

- **OnSuccess**: <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: throws <code>[ServerWorkload.PutServerWorkloadError](src/resources/server-workload.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverWorkload.putServerWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ServerWorkloadExternalDto, ServerWorkload.PutServerWorkloadError&gt;</code>, with `result.value` of type <code>[ServerWorkloadExternalDto](src/models/server-workload-external-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SignOnPolicy

> Source: [SignOnPolicy](src/resources/sign-on-policy.ts)

<details>
<summary><code>getSignonPolicy(options?: RequestOptions): ApiPromise&lt;GetSignInPolicyDto, SignOnPolicy.GetSignonPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a SignOn Policy by its name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.signOnPolicy.getSignonPolicy();
  // TODO: Handle 'response' of type GetSignInPolicyDto
} catch (err) {
  // TODO: Handle 'err' of type SignOnPolicy.GetSignonPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signOnPolicy.getSignonPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSignInPolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signOnPolicy.getSignonPolicy()`

- **OnSuccess**: <code>[GetSignInPolicyDto](src/models/get-sign-in-policy-dto.ts)</code>
- **OnError**: throws <code>[SignOnPolicy.GetSignonPolicyError](src/resources/sign-on-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signOnPolicy.getSignonPolicy().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSignInPolicyDto, SignOnPolicy.GetSignonPolicyError&gt;</code>, with `result.value` of type <code>[GetSignInPolicyDto](src/models/get-sign-in-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SsoIdentityProvider

> Source: [SsoIdentityProvider](src/resources/sso-identity-provider.ts)

<details>
<summary><code>deleteIdentityProvider(request: SsoIdentityProvider.DeleteIdentityProviderRequest, options?: RequestOptions): ApiPromise&lt;undefined, SsoIdentityProvider.DeleteIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a SSO Identity Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ssoIdentityProvider.deleteIdentityProvider({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type SsoIdentityProvider.DeleteIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoIdentityProvider
  .deleteIdentityProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of SSO Identity Provider |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoIdentityProvider.deleteIdentityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SsoIdentityProvider.DeleteIdentityProviderError](src/resources/sso-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoIdentityProvider.deleteIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SsoIdentityProvider.DeleteIdentityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdentityProvider(request: SsoIdentityProvider.GetIdentityProviderRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.GetIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a SSO Identity Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ssoIdentityProvider.getIdentityProvider({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV1SsoIdpsResponse
} catch (err) {
  // TODO: Handle 'err' of type SsoIdentityProvider.GetIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoIdentityProvider
  .getIdentityProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SsoIdpsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of SSO Identity Provider |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoIdentityProvider.getIdentityProvider(request)`

- **OnSuccess**: <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: throws <code>[SsoIdentityProvider.GetIdentityProviderError](src/resources/sso-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoIdentityProvider.getIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.GetIdentityProviderError&gt;</code>, with `result.value` of type <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdentityProviderVerification(request: SsoIdentityProvider.GetIdentityProviderVerificationRequest, options?: RequestOptions): ApiPromise&lt;GenericResponseDto, SsoIdentityProvider.GetIdentityProviderVerificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify the SSO Identity Provider has all necessary configuration data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ssoIdentityProvider.getIdentityProviderVerification({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type GenericResponseDto
} catch (err) {
  // TODO: Handle 'err' of type SsoIdentityProvider.GetIdentityProviderVerificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoIdentityProvider
  .getIdentityProviderVerification({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenericResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of SSO Identity Provider |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoIdentityProvider.getIdentityProviderVerification(request)`

- **OnSuccess**: <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: throws <code>[SsoIdentityProvider.GetIdentityProviderVerificationError](src/resources/sso-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoIdentityProvider.getIdentityProviderVerification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenericResponseDto, SsoIdentityProvider.GetIdentityProviderVerificationError&gt;</code>, with `result.value` of type <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdentityProviders(request?: SsoIdentityProvider.GetIdentityProvidersRequest, options?: RequestOptions): ApiPromise&lt;SsoIdentityProviderDtoListDto, SsoIdentityProvider.GetIdentityProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of SSO Identity Providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ssoIdentityProvider.getIdentityProviders();
  // TODO: Handle 'response' of type SsoIdentityProviderDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type SsoIdentityProvider.GetIdentityProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoIdentityProvider.getIdentityProviders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SsoIdentityProviderDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoIdentityProvider.getIdentityProviders(request)`

- **OnSuccess**: <code>[SsoIdentityProviderDtoListDto](src/models/sso-identity-provider-dto-list-dto.ts)</code>
- **OnError**: throws <code>[SsoIdentityProvider.GetIdentityProvidersError](src/resources/sso-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoIdentityProvider.getIdentityProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SsoIdentityProviderDtoListDto, SsoIdentityProvider.GetIdentityProvidersError&gt;</code>, with `result.value` of type <code>[SsoIdentityProviderDtoListDto](src/models/sso-identity-provider-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchIdentityProvider(request: SsoIdentityProvider.PatchIdentityProviderRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.PatchIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a SSO Identity Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ssoIdentityProvider.patchIdentityProvider({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV1SsoIdpsResponse
} catch (err) {
  // TODO: Handle 'err' of type SsoIdentityProvider.PatchIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoIdentityProvider
  .patchIdentityProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SsoIdpsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of SSO Identity Provider |
| <code>body?</code> | <code>[SsoIdentityProviderPatchDto](src/models/sso-identity-provider-patch-dto.ts)</code> | SSOIdentityProviderPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoIdentityProvider.patchIdentityProvider(request)`

- **OnSuccess**: <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: throws <code>[SsoIdentityProvider.PatchIdentityProviderError](src/resources/sso-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoIdentityProvider.patchIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.PatchIdentityProviderError&gt;</code>, with `result.value` of type <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postIdentityProvider(request?: SsoIdentityProvider.PostIdentityProviderRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.PostIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a SSO Identity Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ssoIdentityProvider.postIdentityProvider();
  // TODO: Handle 'response' of type ApiV1SsoIdpsResponse
} catch (err) {
  // TODO: Handle 'err' of type SsoIdentityProvider.PostIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoIdentityProvider.postIdentityProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SsoIdpsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1SsoIdpsRequest](src/models/unions/api-v1-sso-idps-request.ts)</code> | SSOIdentityProviderDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoIdentityProvider.postIdentityProvider(request)`

- **OnSuccess**: <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: throws <code>[SsoIdentityProvider.PostIdentityProviderError](src/resources/sso-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoIdentityProvider.postIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.PostIdentityProviderError&gt;</code>, with `result.value` of type <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putIdentityProvider(request?: SsoIdentityProvider.PutIdentityProviderRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.PutIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a SSO Identity Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ssoIdentityProvider.putIdentityProvider();
  // TODO: Handle 'response' of type ApiV1SsoIdpsResponse
} catch (err) {
  // TODO: Handle 'err' of type SsoIdentityProvider.PutIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoIdentityProvider.putIdentityProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SsoIdpsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApiV1SsoIdpsRequest](src/models/unions/api-v1-sso-idps-request.ts)</code> | SSOIdentityProviderDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoIdentityProvider.putIdentityProvider(request)`

- **OnSuccess**: <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: throws <code>[SsoIdentityProvider.PutIdentityProviderError](src/resources/sso-identity-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoIdentityProvider.putIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SsoIdpsResponse, SsoIdentityProvider.PutIdentityProviderError&gt;</code>, with `result.value` of type <code>[ApiV1SsoIdpsResponse](src/models/unions/api-v1-sso-idps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SsoSignOnPolicy

> Source: [SsoSignOnPolicy](src/resources/sso-sign-on-policy.ts)

<details>
<summary><code>putSsoSignonPolicy(request?: SsoSignOnPolicy.PutSsoSignonPolicyRequest, options?: RequestOptions): ApiPromise&lt;SsoSignInPolicyDto, SsoSignOnPolicy.PutSsoSignonPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a SSO SignOn Policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ssoSignOnPolicy.putSsoSignonPolicy();
  // TODO: Handle 'response' of type SsoSignInPolicyDto
} catch (err) {
  // TODO: Handle 'err' of type SsoSignOnPolicy.PutSsoSignonPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ssoSignOnPolicy.putSsoSignonPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SsoSignInPolicyDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SsoSignInPolicyDto](src/models/sso-sign-in-policy-dto.ts)</code> | SSOSignInPolicyDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ssoSignOnPolicy.putSsoSignonPolicy(request)`

- **OnSuccess**: <code>[SsoSignInPolicyDto](src/models/sso-sign-in-policy-dto.ts)</code>
- **OnError**: throws <code>[SsoSignOnPolicy.PutSsoSignonPolicyError](src/resources/sso-sign-on-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ssoSignOnPolicy.putSsoSignonPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SsoSignInPolicyDto, SsoSignOnPolicy.PutSsoSignonPolicyError&gt;</code>, with `result.value` of type <code>[SsoSignInPolicyDto](src/models/sso-sign-in-policy-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StandaloneCertificateAuthority

> Source: [StandaloneCertificateAuthority](src/resources/standalone-certificate-authority.ts)

<details>
<summary><code>deleteStandaloneCertificateAuthority(request: StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise&lt;undefined, StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Standalone Certificate Authority identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.standaloneCertificateAuthority.deleteStandaloneCertificateAuthority({
    id: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.standaloneCertificateAuthority
  .deleteStandaloneCertificateAuthority({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Standalone Certificate Authority |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.standaloneCertificateAuthority.deleteStandaloneCertificateAuthority(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError](src/resources/standalone-certificate-authority.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.standaloneCertificateAuthority.deleteStandaloneCertificateAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStandaloneCertificateAuthorities(request?: StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesRequest, options?: RequestOptions): ApiPromise&lt;StandaloneCertificateResponseDtoListDto, StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Standalone Certificate Authorities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.standaloneCertificateAuthority.getStandaloneCertificateAuthorities();
  // TODO: Handle 'response' of type StandaloneCertificateResponseDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.standaloneCertificateAuthority
  .getStandaloneCertificateAuthorities()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StandaloneCertificateResponseDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.standaloneCertificateAuthority.getStandaloneCertificateAuthorities(request)`

- **OnSuccess**: <code>[StandaloneCertificateResponseDtoListDto](src/models/standalone-certificate-response-dto-list-dto.ts)</code>
- **OnError**: throws <code>[StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError](src/resources/standalone-certificate-authority.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.standaloneCertificateAuthority.getStandaloneCertificateAuthorities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StandaloneCertificateResponseDtoListDto, StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError&gt;</code>, with `result.value` of type <code>[StandaloneCertificateResponseDtoListDto](src/models/standalone-certificate-response-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStandaloneCertificateAuthority(request: StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Standalone Certificate Authority identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.standaloneCertificateAuthority.getStandaloneCertificateAuthority({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type StandaloneCertificateResponseDto
} catch (err) {
  // TODO: Handle 'err' of type StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.standaloneCertificateAuthority
  .getStandaloneCertificateAuthority({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StandaloneCertificateResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Standalone Certificate Authority |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.standaloneCertificateAuthority.getStandaloneCertificateAuthority(request)`

- **OnSuccess**: <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: throws <code>[StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError](src/resources/standalone-certificate-authority.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.standaloneCertificateAuthority.getStandaloneCertificateAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError&gt;</code>, with `result.value` of type <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchStandaloneCertificateAuthority(request: StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Standalone Certificate Authority identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.standaloneCertificateAuthority.patchStandaloneCertificateAuthority({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type StandaloneCertificateResponseDto
} catch (err) {
  // TODO: Handle 'err' of type StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.standaloneCertificateAuthority
  .patchStandaloneCertificateAuthority({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StandaloneCertificateResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Standalone Certificate Authority |
| <code>body?</code> | <code>[StandaloneCertificatePatchDto](src/models/standalone-certificate-patch-dto.ts)</code> | StandaloneCertificatePatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.standaloneCertificateAuthority.patchStandaloneCertificateAuthority(request)`

- **OnSuccess**: <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: throws <code>[StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError](src/resources/standalone-certificate-authority.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.standaloneCertificateAuthority.patchStandaloneCertificateAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError&gt;</code>, with `result.value` of type <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postStandaloneCertificateAuthority(request?: StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Standalone Certificate Authority.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.standaloneCertificateAuthority.postStandaloneCertificateAuthority();
  // TODO: Handle 'response' of type StandaloneCertificateResponseDto
} catch (err) {
  // TODO: Handle 'err' of type StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.standaloneCertificateAuthority.postStandaloneCertificateAuthority().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StandaloneCertificateResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StandaloneCertificateRequestDto](src/models/standalone-certificate-request-dto.ts)</code> | StandaloneCertificateDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.standaloneCertificateAuthority.postStandaloneCertificateAuthority(request)`

- **OnSuccess**: <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: throws <code>[StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError](src/resources/standalone-certificate-authority.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.standaloneCertificateAuthority.postStandaloneCertificateAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError&gt;</code>, with `result.value` of type <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putStandaloneCertificateAuthority(request?: StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityRequest, options?: RequestOptions): ApiPromise&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Standalone Certificate Authority.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.standaloneCertificateAuthority.putStandaloneCertificateAuthority();
  // TODO: Handle 'response' of type StandaloneCertificateResponseDto
} catch (err) {
  // TODO: Handle 'err' of type StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.standaloneCertificateAuthority.putStandaloneCertificateAuthority().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StandaloneCertificateResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StandaloneCertificateRequestDto](src/models/standalone-certificate-request-dto.ts)</code> | StandaloneCertificateDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.standaloneCertificateAuthority.putStandaloneCertificateAuthority(request)`

- **OnSuccess**: <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: throws <code>[StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError](src/resources/standalone-certificate-authority.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.standaloneCertificateAuthority.putStandaloneCertificateAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StandaloneCertificateResponseDto, StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError&gt;</code>, with `result.value` of type <code>[StandaloneCertificateResponseDto](src/models/standalone-certificate-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StandaloneTlsDecrypt

> Source: [StandaloneTlsDecrypt](src/resources/standalone-tls-decrypt.ts)

<details>
<summary><code>standaloneRootCa(request: StandaloneTlsDecrypt.StandaloneRootCaRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Download the Standalone Root CA Certificate. This CA Certificate can be used for TLS verification when utilizing the Aembit TLS Decrypt feature.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.standaloneTlsDecrypt.standaloneRootCa({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.standaloneTlsDecrypt
  .standaloneRootCa({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Standalone Certificate Authority |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.standaloneTlsDecrypt.standaloneRootCa(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.standaloneTlsDecrypt.standaloneRootCa(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TlsDecrypt

> Source: [TlsDecrypt](src/resources/tls-decrypt.ts)

<details>
<summary><code>rootCa(options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Download the Tenant Root CA Certificate. This CA Certificate can be used for TLS verification when utilizing the Aembit TLS Decrypt feature.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tlsDecrypt.rootCa();
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tlsDecrypt.rootCa().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tlsDecrypt.rootCa()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tlsDecrypt.rootCa().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TrustProvider

> Source: [TrustProvider](src/resources/trust-provider.ts)

<details>
<summary><code>deleteTrustProvider(request: TrustProvider.DeleteTrustProviderRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustProvider.DeleteTrustProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Trust Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustProvider.deleteTrustProvider({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type TrustProvider.DeleteTrustProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProvider
  .deleteTrustProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Trust Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProvider.deleteTrustProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustProvider.DeleteTrustProviderError](src/resources/trust-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProvider.deleteTrustProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustProvider.DeleteTrustProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustProvider(request: TrustProvider.GetTrustProviderRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderDto, TrustProvider.GetTrustProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Trust Provider identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProvider.getTrustProvider({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TrustProviderDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProvider.GetTrustProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProvider
  .getTrustProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Trust Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProvider.getTrustProvider(request)`

- **OnSuccess**: <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: throws <code>[TrustProvider.GetTrustProviderError](src/resources/trust-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProvider.getTrustProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderDto, TrustProvider.GetTrustProviderError&gt;</code>, with `result.value` of type <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustProviders(request?: TrustProvider.GetTrustProvidersRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderListDto, TrustProvider.GetTrustProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Trust Providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProvider.getTrustProviders();
  // TODO: Handle 'response' of type TrustProviderListDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProvider.GetTrustProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProvider.getTrustProviders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |
| <code>active?</code> | <code>boolean</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProvider.getTrustProviders(request)`

- **OnSuccess**: <code>[TrustProviderListDto](src/models/trust-provider-list-dto.ts)</code>
- **OnError**: throws <code>[TrustProvider.GetTrustProvidersError](src/resources/trust-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProvider.getTrustProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderListDto, TrustProvider.GetTrustProvidersError&gt;</code>, with `result.value` of type <code>[TrustProviderListDto](src/models/trust-provider-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchTrustProvider(request: TrustProvider.PatchTrustProviderRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderDto, TrustProvider.PatchTrustProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a Trust Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProvider.patchTrustProvider({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TrustProviderDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProvider.PatchTrustProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProvider
  .patchTrustProvider({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Trust Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[TrustProviderPatchDto](src/models/trust-provider-patch-dto.ts)</code> | TrustProviderPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProvider.patchTrustProvider(request)`

- **OnSuccess**: <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: throws <code>[TrustProvider.PatchTrustProviderError](src/resources/trust-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProvider.patchTrustProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderDto, TrustProvider.PatchTrustProviderError&gt;</code>, with `result.value` of type <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postTrustProvider(request?: TrustProvider.PostTrustProviderRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderDto, TrustProvider.PostTrustProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Trust Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProvider.postTrustProvider();
  // TODO: Handle 'response' of type TrustProviderDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProvider.PostTrustProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProvider.postTrustProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code> | TrustProviderDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProvider.postTrustProvider(request)`

- **OnSuccess**: <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: throws <code>[TrustProvider.PostTrustProviderError](src/resources/trust-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProvider.postTrustProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderDto, TrustProvider.PostTrustProviderError&gt;</code>, with `result.value` of type <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putTrustProvider(request?: TrustProvider.PutTrustProviderRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderDto, TrustProvider.PutTrustProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Trust Provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProvider.putTrustProvider();
  // TODO: Handle 'response' of type TrustProviderDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProvider.PutTrustProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProvider.putTrustProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code> | TrustProviderDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProvider.putTrustProvider(request)`

- **OnSuccess**: <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: throws <code>[TrustProvider.PutTrustProviderError](src/resources/trust-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProvider.putTrustProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderDto, TrustProvider.PutTrustProviderError&gt;</code>, with `result.value` of type <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TrustProviderSecret

> Source: [TrustProviderSecret](src/resources/trust-provider-secret.ts)

<details>
<summary><code>deleteTrustProviderSecret(request: TrustProviderSecret.DeleteTrustProviderSecretRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustProviderSecret.DeleteTrustProviderSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Trust Provider Secret identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustProviderSecret.deleteTrustProviderSecret({
    tpId: "00000000-0000-0000-0000-000000000000",
    secretId: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustProviderSecret.DeleteTrustProviderSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProviderSecret
  .deleteTrustProviderSecret({
    tpId: "00000000-0000-0000-0000-000000000000",
    secretId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tpId</code> | <code>string</code> | ID of Trust Provider |
| <code>secretId</code> | <code>string</code> | ID of Trust Provider Secret |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProviderSecret.deleteTrustProviderSecret(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustProviderSecret.DeleteTrustProviderSecretError](src/resources/trust-provider-secret.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProviderSecret.deleteTrustProviderSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustProviderSecret.DeleteTrustProviderSecretError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustProviderSecret(request: TrustProviderSecret.GetTrustProviderSecretRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderDto, TrustProviderSecret.GetTrustProviderSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Trust Provider Secret identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProviderSecret.getTrustProviderSecret({
    tpId: "00000000-0000-0000-0000-000000000000",
    secretId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TrustProviderDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProviderSecret.GetTrustProviderSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProviderSecret
  .getTrustProviderSecret({
    tpId: "00000000-0000-0000-0000-000000000000",
    secretId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tpId</code> | <code>string</code> | ID of Trust Provider |
| <code>secretId</code> | <code>string</code> | ID of Trust Provider Secret |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProviderSecret.getTrustProviderSecret(request)`

- **OnSuccess**: <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: throws <code>[TrustProviderSecret.GetTrustProviderSecretError](src/resources/trust-provider-secret.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProviderSecret.getTrustProviderSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderDto, TrustProviderSecret.GetTrustProviderSecretError&gt;</code>, with `result.value` of type <code>[TrustProviderDto](src/models/trust-provider-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustProvidersSecrets(request: TrustProviderSecret.GetTrustProvidersSecretsRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderSecretDtoListDto, TrustProviderSecret.GetTrustProvidersSecretsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Trust Provider Secrets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProviderSecret.getTrustProvidersSecrets({
    tpId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TrustProviderSecretDtoListDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProviderSecret.GetTrustProvidersSecretsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProviderSecret
  .getTrustProvidersSecrets({ tpId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderSecretDtoListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tpId</code> | <code>string</code> | ID of Trust Provider |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProviderSecret.getTrustProvidersSecrets(request)`

- **OnSuccess**: <code>[TrustProviderSecretDtoListDto](src/models/trust-provider-secret-dto-list-dto.ts)</code>
- **OnError**: throws <code>[TrustProviderSecret.GetTrustProvidersSecretsError](src/resources/trust-provider-secret.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProviderSecret.getTrustProvidersSecrets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderSecretDtoListDto, TrustProviderSecret.GetTrustProvidersSecretsError&gt;</code>, with `result.value` of type <code>[TrustProviderSecretDtoListDto](src/models/trust-provider-secret-dto-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postTrustProviderSecret(request: TrustProviderSecret.PostTrustProviderSecretRequest, options?: RequestOptions): ApiPromise&lt;TrustProviderSecretDto, TrustProviderSecret.PostTrustProviderSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Trust Provider Secret.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustProviderSecret.postTrustProviderSecret({
    tpId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type TrustProviderSecretDto
} catch (err) {
  // TODO: Handle 'err' of type TrustProviderSecret.PostTrustProviderSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustProviderSecret
  .postTrustProviderSecret({ tpId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustProviderSecretDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tpId</code> | <code>string</code> | ID of Trust Provider |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[TrustProviderSecretSlimDto](src/models/trust-provider-secret-slim-dto.ts)</code> | TrustProviderDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustProviderSecret.postTrustProviderSecret(request)`

- **OnSuccess**: <code>[TrustProviderSecretDto](src/models/trust-provider-secret-dto.ts)</code>
- **OnError**: throws <code>[TrustProviderSecret.PostTrustProviderSecretError](src/resources/trust-provider-secret.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustProviderSecret.postTrustProviderSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustProviderSecretDto, TrustProviderSecret.PostTrustProviderSecretError&gt;</code>, with `result.value` of type <code>[TrustProviderSecretDto](src/models/trust-provider-secret-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## User

> Source: [User](src/resources/user.ts)

<details>
<summary><code>deleteUser(request: User.DeleteUserRequest, options?: RequestOptions): ApiPromise&lt;undefined, User.DeleteUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a User identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.user.deleteUser({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type User.DeleteUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.deleteUser({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of User |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.deleteUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[User.DeleteUserError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.deleteUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, User.DeleteUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUser(request: User.GetUserRequest, options?: RequestOptions): ApiPromise&lt;UserDto, User.GetUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a User identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.getUser({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type UserDto
} catch (err) {
  // TODO: Handle 'err' of type User.GetUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.getUser({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UserDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of User |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.getUser(request)`

- **OnSuccess**: <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: throws <code>[User.GetUserError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.getUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UserDto, User.GetUserError&gt;</code>, with `result.value` of type <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsers(request?: User.GetUsersRequest, options?: RequestOptions): ApiPromise&lt;UserListDto, User.GetUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Users.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.getUsers();
  // TODO: Handle 'response' of type UserListDto
} catch (err) {
  // TODO: Handle 'err' of type User.GetUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.getUsers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UserListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>filter?</code> | <code>string</code> | - |
| <code>order?</code> | <code>string</code> | - |
| <code>groupBy?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.getUsers(request)`

- **OnSuccess**: <code>[UserListDto](src/models/user-list-dto.ts)</code>
- **OnError**: throws <code>[User.GetUsersError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.getUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UserListDto, User.GetUsersError&gt;</code>, with `result.value` of type <code>[UserListDto](src/models/user-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchUser(request: User.PatchUserRequest, options?: RequestOptions): ApiPromise&lt;UserDto, User.PatchUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Patch a User identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.patchUser({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type UserDto
} catch (err) {
  // TODO: Handle 'err' of type User.PatchUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.patchUser({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UserDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of User |
| <code>body?</code> | <code>[UserPatchDto](src/models/user-patch-dto.ts)</code> | UserPatchDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.patchUser(request)`

- **OnSuccess**: <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: throws <code>[User.PatchUserError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.patchUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UserDto, User.PatchUserError&gt;</code>, with `result.value` of type <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postUser(request?: User.PostUserRequest, options?: RequestOptions): ApiPromise&lt;UserDto, User.PostUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a User.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.postUser();
  // TODO: Handle 'response' of type UserDto
} catch (err) {
  // TODO: Handle 'err' of type User.PostUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.postUser().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UserDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UserDto](src/models/user-dto.ts)</code> | UserDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.postUser(request)`

- **OnSuccess**: <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: throws <code>[User.PostUserError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.postUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UserDto, User.PostUserError&gt;</code>, with `result.value` of type <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postUserUnlock(request: User.PostUserUnlockRequest, options?: RequestOptions): ApiPromise&lt;GenericResponseDto, User.PostUserUnlockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unlock a User identified by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.postUserUnlock({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type GenericResponseDto
} catch (err) {
  // TODO: Handle 'err' of type User.PostUserUnlockError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.postUserUnlock({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenericResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of User |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.postUserUnlock(request)`

- **OnSuccess**: <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: throws <code>[User.PostUserUnlockError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.postUserUnlock(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenericResponseDto, User.PostUserUnlockError&gt;</code>, with `result.value` of type <code>[GenericResponseDto](src/models/generic-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putUser(request: User.PutUserRequest, options?: RequestOptions): ApiPromise&lt;UserDto, User.PutUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a User.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.putUser({ id: "some example string" });
  // TODO: Handle 'response' of type UserDto
} catch (err) {
  // TODO: Handle 'err' of type User.PutUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.putUser({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UserDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>body?</code> | <code>[UserDto](src/models/user-dto.ts)</code> | UserDTO |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.putUser(request)`

- **OnSuccess**: <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: throws <code>[User.PutUserError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.putUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UserDto, User.PutUserError&gt;</code>, with `result.value` of type <code>[UserDto](src/models/user-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WorkloadEvent

> Source: [WorkloadEvent](src/resources/workload-event.ts)

<details>
<summary><code>getWorkloadEvent(request: WorkloadEvent.GetWorkloadEventRequest, options?: RequestOptions): ApiPromise&lt;EventDto, WorkloadEvent.GetWorkloadEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Workload Event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workloadEvent.getWorkloadEvent({
    id: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type EventDto
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEvent.GetWorkloadEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEvent
  .getWorkloadEvent({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of Workload Event |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEvent.getWorkloadEvent(request)`

- **OnSuccess**: <code>[EventDto](src/models/event-dto.ts)</code>
- **OnError**: throws <code>[WorkloadEvent.GetWorkloadEventError](src/resources/workload-event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEvent.getWorkloadEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventDto, WorkloadEvent.GetWorkloadEventError&gt;</code>, with `result.value` of type <code>[EventDto](src/models/event-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkloadEvents(request?: WorkloadEvent.GetWorkloadEventsRequest, options?: RequestOptions): ApiPromise&lt;EventListDto, WorkloadEvent.GetWorkloadEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a page of Workload Events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workloadEvent.getWorkloadEvents();
  // TODO: Handle 'response' of type EventListDto
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEvent.GetWorkloadEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEvent.getWorkloadEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventListDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>order?</code> | <code>string</code> | - |
| <code>search?</code> | <code>string</code> | - |
| <code>spanLastMinutes?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>spanLastHours?</code> | <code>number</code> | -<br>**Default**: 24 |
| <code>startDate?</code> | <code>Date</code> (date-time) | - |
| <code>endDate?</code> | <code>Date</code> (date-time) | - |
| <code>applicationProtocol?</code> | <code>string</code> | - |
| <code>severity?</code> | <code>string</code> | - |
| <code>sourceWorkload?</code> | <code>string[]</code> | - |
| <code>targetWorkload?</code> | <code>string[]</code> | - |
| <code>userId?</code> | <code>string</code> | - |
| <code>xAembitResourceSet?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEvent.getWorkloadEvents(request)`

- **OnSuccess**: <code>[EventListDto](src/models/event-list-dto.ts)</code>
- **OnError**: throws <code>[WorkloadEvent.GetWorkloadEventsError](src/resources/workload-event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEvent.getWorkloadEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventListDto, WorkloadEvent.GetWorkloadEventsError&gt;</code>, with `result.value` of type <code>[EventListDto](src/models/event-list-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AembitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

