import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessConditionPatchDtoInternalSchema,
  type AccessConditionPatchDto,
} from "../models/access-condition-patch-dto.js";
import {
  accessConditionV2DtoAccessConditionListDtoInternalSchema,
  type AccessConditionV2DtoAccessConditionListDto,
} from "../models/access-condition-v2-dto-access-condition-list-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import {
  apiV2AccessConditionsRequestInternalSchema,
  type ApiV2AccessConditionsRequest,
} from "../models/unions/api-v2-access-conditions-request.js";
import {
  apiV2AccessConditionsResponseInternalSchema,
  type ApiV2AccessConditionsResponse,
} from "../models/unions/api-v2-access-conditions-response.js";
import type { Servers } from "../servers.js";

export class AccessConditionV2 {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a single Access Condition
   *
   * @remarks
   * Delete a specific Access Condition identified by its ID.
   *
   * @returns Deleted the Access Condition
   *
   * @throws {@link AccessConditionV2.DeleteAccessCondition2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessCondition2(
    request: AccessConditionV2.DeleteAccessCondition2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessConditionV2.DeleteAccessCondition2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v2/access-conditions/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessConditionV2.DeleteAccessCondition2Error,
      },
      options,
    );
  }

  /**
   * Get the identified Access Condition
   *
   * @remarks
   * Get the Access Condition identified by its ID.
   *
   * @returns Access Condition
   *
   * @throws {@link AccessConditionV2.GetAccessCondition2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessCondition2(
    request: AccessConditionV2.GetAccessCondition2Request,
    options?: RequestOptions,
  ): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.GetAccessCondition2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/access-conditions/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV2AccessConditionsResponseInternalSchema },
        errorFactory: AccessConditionV2.GetAccessCondition2Error,
      },
      options,
    );
  }

  /**
   * Get a page of Access Conditions
   *
   * @remarks
   * Retrieve a page of Aembit Access Conditions.
   *
   * @returns Page of Access Conditions
   *
   * @throws {@link AccessConditionV2.GetAccessConditions2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessConditions2(
    request: AccessConditionV2.GetAccessConditions2Request = {},
    options?: RequestOptions,
  ): ApiPromise<AccessConditionV2DtoAccessConditionListDto, AccessConditionV2.GetAccessConditions2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/access-conditions"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
          { name: "group-by", value: request.groupBy, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accessConditionV2DtoAccessConditionListDtoInternalSchema },
        errorFactory: AccessConditionV2.GetAccessConditions2Error,
      },
      options,
    );
  }

  /**
   * Patch a single Access Condition
   *
   * @remarks
   * Patch a specific Access Condition identified by its ID.
   *
   * @returns Successfully updated Access Condition
   *
   * @throws {@link AccessConditionV2.PatchAccessCondition2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAccessCondition2(
    request: AccessConditionV2.PatchAccessCondition2Request,
    options?: RequestOptions,
  ): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.PatchAccessCondition2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v2/access-conditions/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accessConditionPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV2AccessConditionsResponseInternalSchema },
        errorFactory: AccessConditionV2.PatchAccessCondition2Error,
      },
      options,
    );
  }

  /**
   * Create an Access Condition
   *
   * @remarks
   * Create an Aembit Access Condition which can then be associated with an Access Policy.
   *
   * @returns Successfully created Access Condition
   *
   * @throws {@link AccessConditionV2.PostAccessCondition2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAccessCondition2(
    request: AccessConditionV2.PostAccessCondition2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.PostAccessCondition2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v2/access-conditions"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV2AccessConditionsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV2AccessConditionsResponseInternalSchema },
        errorFactory: AccessConditionV2.PostAccessCondition2Error,
      },
      options,
    );
  }

  /**
   * Update a single Access Condition
   *
   * @remarks
   * Update a specific Access Condition identified by its ID.
   *
   * @returns Successfully updated Access Condition
   *
   * @throws {@link AccessConditionV2.PutAccessCondition2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccessCondition2(
    request: AccessConditionV2.PutAccessCondition2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV2AccessConditionsResponse, AccessConditionV2.PutAccessCondition2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v2/access-conditions"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV2AccessConditionsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV2AccessConditionsResponseInternalSchema },
        errorFactory: AccessConditionV2.PutAccessCondition2Error,
      },
      options,
    );
  }
}

export namespace AccessConditionV2 {
  export type DeleteAccessCondition2Request = {
    /** ID of Access Condition */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteAccessCondition2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessCondition2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessCondition2Request = {
    /** ID of Access Condition */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessCondition2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessCondition2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessConditions2Request = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessConditions2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessConditions2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchAccessCondition2Request = {
    /** ID of Access Condition */
    id: string;
    xAembitResourceSet?: string;
    /** AccessConditionPatchDTO */
    body?: AccessConditionPatchDto;
  };

  export class PatchAccessCondition2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAccessCondition2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAccessCondition2Request = {
    xAembitResourceSet?: string;
    /** AccessConditionV2DTO */
    body?: ApiV2AccessConditionsRequest;
  };

  export class PostAccessCondition2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAccessCondition2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutAccessCondition2Request = {
    xAembitResourceSet?: string;
    /** AccessConditionDTO */
    body?: ApiV2AccessConditionsRequest;
  };

  export class PutAccessCondition2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccessCondition2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
