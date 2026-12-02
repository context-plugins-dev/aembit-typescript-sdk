import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  contentSecurityDtoListDtoInternalSchema,
  type ContentSecurityDtoListDto,
} from "../models/content-security-dto-list-dto.js";
import {
  contentSecurityPatchDtoInternalSchema,
  type ContentSecurityPatchDto,
} from "../models/content-security-patch-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import {
  apiV1ContentSecurityRequestInternalSchema,
  type ApiV1ContentSecurityRequest,
} from "../models/unions/api-v1-content-security-request.js";
import {
  apiV1ContentSecurityResponseInternalSchema,
  type ApiV1ContentSecurityResponse,
} from "../models/unions/api-v1-content-security-response.js";
import type { Servers } from "../servers.js";

export class ContentSecurityApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Content Security
   *
   * @remarks
   * Delete a Content Security identified by its ID.
   *
   * @returns Successfully deleted Content Security
   *
   * @throws {@link ContentSecurityApi.DeleteContentSecurityError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContentSecurity(
    request: ContentSecurityApi.DeleteContentSecurityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContentSecurityApi.DeleteContentSecurityError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/content-security/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContentSecurityApi.DeleteContentSecurityError,
      },
      options,
    );
  }

  /**
   * Get a Content Security
   *
   * @remarks
   * Get a Content Security identified by its ID.
   *
   * @returns Content Security
   *
   * @throws {@link ContentSecurityApi.GetContentSecurityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContentSecurity(
    request: ContentSecurityApi.GetContentSecurityRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.GetContentSecurityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/content-security/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1ContentSecurityResponseInternalSchema },
        errorFactory: ContentSecurityApi.GetContentSecurityError,
      },
      options,
    );
  }

  /**
   * Get a page of Content Security
   *
   * @remarks
   * Get a page of Content Security.
   *
   * @returns Page of Content Security
   *
   * @throws {@link ContentSecurityApi.GetContentSecurityListError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContentSecurityList(
    request: ContentSecurityApi.GetContentSecurityListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContentSecurityDtoListDto, ContentSecurityApi.GetContentSecurityListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/content-security"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
          { name: "group-by", value: request.groupBy, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contentSecurityDtoListDtoInternalSchema },
        errorFactory: ContentSecurityApi.GetContentSecurityListError,
      },
      options,
    );
  }

  /**
   * Patch a Content Security
   *
   * @remarks
   * Patch a Content Security identified by its ID.
   *
   * @returns Patched Content Security
   *
   * @throws {@link ContentSecurityApi.PatchContentSecurityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchContentSecurity(
    request: ContentSecurityApi.PatchContentSecurityRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.PatchContentSecurityError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/content-security/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contentSecurityPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1ContentSecurityResponseInternalSchema },
        errorFactory: ContentSecurityApi.PatchContentSecurityError,
      },
      options,
    );
  }

  /**
   * Create a Content Security
   *
   * @remarks
   * Create a Content Security.
   *
   * @returns Created Content Security
   *
   * @throws {@link ContentSecurityApi.PostContentSecurityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postContentSecurity(
    request: ContentSecurityApi.PostContentSecurityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.PostContentSecurityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/content-security"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1ContentSecurityRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1ContentSecurityResponseInternalSchema },
        errorFactory: ContentSecurityApi.PostContentSecurityError,
      },
      options,
    );
  }

  /**
   * Update a Content Security
   *
   * @remarks
   * Update a Content Security.
   *
   * @returns Updated Content Security
   *
   * @throws {@link ContentSecurityApi.PutContentSecurityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putContentSecurity(
    request: ContentSecurityApi.PutContentSecurityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1ContentSecurityResponse, ContentSecurityApi.PutContentSecurityError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/content-security"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1ContentSecurityRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1ContentSecurityResponseInternalSchema },
        errorFactory: ContentSecurityApi.PutContentSecurityError,
      },
      options,
    );
  }
}

export namespace ContentSecurityApi {
  export type DeleteContentSecurityRequest = {
    /** ID of Content Security */
    id: string;
  };

  export class DeleteContentSecurityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContentSecurityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetContentSecurityRequest = {
    /** ID of Content Security */
    id: string;
  };

  export class GetContentSecurityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContentSecurityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetContentSecurityListRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetContentSecurityListError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContentSecurityListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchContentSecurityRequest = {
    /** ID of Content Security */
    id: string;
    /** ContentSecurityPatchDTO */
    body?: ContentSecurityPatchDto;
  };

  export class PatchContentSecurityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchContentSecurityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostContentSecurityRequest = {
    /** ContentSecurityDTO */
    body?: ApiV1ContentSecurityRequest;
  };

  export class PostContentSecurityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostContentSecurityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutContentSecurityRequest = {
    /** ContentSecurityDTO */
    body?: ApiV1ContentSecurityRequest;
  };

  export class PutContentSecurityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutContentSecurityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
