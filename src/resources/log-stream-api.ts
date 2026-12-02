import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { logStreamListDtoInternalSchema, type LogStreamListDto } from "../models/log-stream-list-dto.js";
import { logStreamPatchDtoInternalSchema, type LogStreamPatchDto } from "../models/log-stream-patch-dto.js";
import {
  apiV1LogStreamsRequestInternalSchema,
  type ApiV1LogStreamsRequest,
} from "../models/unions/api-v1-log-streams-request.js";
import {
  apiV1LogStreamsResponseInternalSchema,
  type ApiV1LogStreamsResponse,
} from "../models/unions/api-v1-log-streams-response.js";
import type { Servers } from "../servers.js";

export class LogStreamApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Log Stream
   *
   * @remarks
   * Delete a Log Stream identified by its ID.
   *
   * @returns Successfully deleted Log Stream
   *
   * @throws {@link LogStreamApi.DeleteLogStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLogStream(
    request: LogStreamApi.DeleteLogStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogStreamApi.DeleteLogStreamError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/log-streams/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogStreamApi.DeleteLogStreamError,
      },
      options,
    );
  }

  /**
   * Get a Log Stream
   *
   * @remarks
   * Get a Log Stream identified by its ID.
   *
   * @returns Log Stream
   *
   * @throws {@link LogStreamApi.GetLogStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLogStream(
    request: LogStreamApi.GetLogStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.GetLogStreamError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/log-streams/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1LogStreamsResponseInternalSchema },
        errorFactory: LogStreamApi.GetLogStreamError,
      },
      options,
    );
  }

  /**
   * Get a page of Log Streams
   *
   * @remarks
   * Get a page of Log Streams.
   *
   * @returns Page of Log Streams
   *
   * @throws {@link LogStreamApi.GetLogStreamsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLogStreams(
    request: LogStreamApi.GetLogStreamsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<LogStreamListDto, LogStreamApi.GetLogStreamsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/log-streams"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: logStreamListDtoInternalSchema },
        errorFactory: LogStreamApi.GetLogStreamsError,
      },
      options,
    );
  }

  /**
   * Patch a Log Stream
   *
   * @remarks
   * Patch a Log Stream identified by its ID.
   *
   * @returns Patched Log Stream
   *
   * @throws {@link LogStreamApi.PatchLogStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchLogStream(
    request: LogStreamApi.PatchLogStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.PatchLogStreamError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/log-streams/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => logStreamPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1LogStreamsResponseInternalSchema },
        errorFactory: LogStreamApi.PatchLogStreamError,
      },
      options,
    );
  }

  /**
   * Create a Log Stream
   *
   * @remarks
   * Create a Log Stream.
   *
   * @returns Created Log Stream
   *
   * @throws {@link LogStreamApi.PostLogStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postLogStream(
    request: LogStreamApi.PostLogStreamRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.PostLogStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/log-streams"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1LogStreamsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1LogStreamsResponseInternalSchema },
        errorFactory: LogStreamApi.PostLogStreamError,
      },
      options,
    );
  }

  /**
   * Update a Log Stream
   *
   * @remarks
   * Update a Log Stream.
   *
   * @returns Updated Log Stream
   *
   * @throws {@link LogStreamApi.PutLogStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putLogStream(
    request: LogStreamApi.PutLogStreamRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1LogStreamsResponse, LogStreamApi.PutLogStreamError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/log-streams"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1LogStreamsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1LogStreamsResponseInternalSchema },
        errorFactory: LogStreamApi.PutLogStreamError,
      },
      options,
    );
  }
}

export namespace LogStreamApi {
  export type DeleteLogStreamRequest = {
    /** ID of Log Stream */
    id: string;
  };

  export class DeleteLogStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLogStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetLogStreamRequest = {
    /** ID of Log Stream */
    id: string;
  };

  export class GetLogStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLogStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetLogStreamsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
  };

  export class GetLogStreamsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLogStreamsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchLogStreamRequest = {
    /** ID of Log Stream */
    id: string;
    /** LogStreamPatchDTO */
    body?: LogStreamPatchDto;
  };

  export class PatchLogStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchLogStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostLogStreamRequest = {
    /** LogStreamDTO */
    body?: ApiV1LogStreamsRequest;
  };

  export class PostLogStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostLogStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutLogStreamRequest = {
    /** LogStreamDTO */
    body?: ApiV1LogStreamsRequest;
  };

  export class PutLogStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutLogStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
