import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessConditionDtoAccessConditionListDtoInternalSchema,
  type AccessConditionDtoAccessConditionListDto,
} from "../models/access-condition-dto-access-condition-list-dto.js";
import { accessConditionDtoInternalSchema, type AccessConditionDto } from "../models/access-condition-dto.js";
import {
  accessConditionPatchDtoInternalSchema,
  type AccessConditionPatchDto,
} from "../models/access-condition-patch-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class AccessConditionApi {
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
   * @throws {@link AccessConditionApi.DeleteAccessConditionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessCondition(
    request: AccessConditionApi.DeleteAccessConditionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessConditionApi.DeleteAccessConditionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/access-conditions/{id}"),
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
        errorFactory: AccessConditionApi.DeleteAccessConditionError,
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
   * @throws {@link AccessConditionApi.GetAccessConditionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessCondition(
    request: AccessConditionApi.GetAccessConditionRequest,
    options?: RequestOptions,
  ): ApiPromise<AccessConditionDto, AccessConditionApi.GetAccessConditionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/access-conditions/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accessConditionDtoInternalSchema },
        errorFactory: AccessConditionApi.GetAccessConditionError,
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
   * @throws {@link AccessConditionApi.GetAccessConditionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessConditions(
    request: AccessConditionApi.GetAccessConditionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccessConditionDtoAccessConditionListDto, AccessConditionApi.GetAccessConditionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/access-conditions"),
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
        success: { kind: "json", schema: accessConditionDtoAccessConditionListDtoInternalSchema },
        errorFactory: AccessConditionApi.GetAccessConditionsError,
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
   * @throws {@link AccessConditionApi.PatchAccessConditionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAccessCondition(
    request: AccessConditionApi.PatchAccessConditionRequest,
    options?: RequestOptions,
  ): ApiPromise<AccessConditionDto, AccessConditionApi.PatchAccessConditionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/access-conditions/{id}"),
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
        success: { kind: "json", schema: accessConditionDtoInternalSchema },
        errorFactory: AccessConditionApi.PatchAccessConditionError,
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
   * @throws {@link AccessConditionApi.PostAccessConditionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAccessCondition(
    request: AccessConditionApi.PostAccessConditionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccessConditionDto, AccessConditionApi.PostAccessConditionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/access-conditions"),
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
          schema: s.optional(s.lazy(() => accessConditionDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: accessConditionDtoInternalSchema },
        errorFactory: AccessConditionApi.PostAccessConditionError,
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
   * @throws {@link AccessConditionApi.PutAccessConditionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccessCondition(
    request: AccessConditionApi.PutAccessConditionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccessConditionDto, AccessConditionApi.PutAccessConditionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/access-conditions"),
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
          schema: s.optional(s.lazy(() => accessConditionDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: accessConditionDtoInternalSchema },
        errorFactory: AccessConditionApi.PutAccessConditionError,
      },
      options,
    );
  }
}

export namespace AccessConditionApi {
  export type DeleteAccessConditionRequest = {
    /** ID of Access Condition */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteAccessConditionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessConditionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessConditionRequest = {
    /** ID of Access Condition */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessConditionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessConditionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessConditionsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessConditionsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessConditionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchAccessConditionRequest = {
    /** ID of Access Condition */
    id: string;
    xAembitResourceSet?: string;
    /** AccessConditionPatchDTO */
    body?: AccessConditionPatchDto;
  };

  export class PatchAccessConditionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAccessConditionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAccessConditionRequest = {
    xAembitResourceSet?: string;
    /** AccessConditionDTO */
    body?: AccessConditionDto;
  };

  export class PostAccessConditionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAccessConditionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutAccessConditionRequest = {
    xAembitResourceSet?: string;
    /** AccessConditionDTO */
    body?: AccessConditionDto;
  };

  export class PutAccessConditionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccessConditionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
