import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { entityPatchDtoInternalSchema, type EntityPatchDto } from "../models/entity-patch-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import {
  serverWorkloadExternalDtoInternalSchema,
  type ServerWorkloadExternalDto,
} from "../models/server-workload-external-dto.js";
import {
  serverWorkloadListDtoInternalSchema,
  type ServerWorkloadListDto,
} from "../models/server-workload-list-dto.js";
import type { Servers } from "../servers.js";

export class ServerWorkload {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Server Workload
   *
   * @remarks
   * Delete a Server Workload identified by its ID.
   *
   * @returns Successfully deleted Server Workload
   *
   * @throws {@link ServerWorkload.DeleteServerWorkloadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteServerWorkload(
    request: ServerWorkload.DeleteServerWorkloadRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServerWorkload.DeleteServerWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/server-workloads/{id}"),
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
        errorFactory: ServerWorkload.DeleteServerWorkloadError,
      },
      options,
    );
  }

  /**
   * Get a Server Workload
   *
   * @remarks
   * Get a Server Workload identified by its ID.
   *
   * @returns Server Workload
   *
   * @throws {@link ServerWorkload.GetServerWorkloadError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServerWorkload(
    request: ServerWorkload.GetServerWorkloadRequest,
    options?: RequestOptions,
  ): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.GetServerWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/server-workloads/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: serverWorkloadExternalDtoInternalSchema },
        errorFactory: ServerWorkload.GetServerWorkloadError,
      },
      options,
    );
  }

  /**
   * Get a page of Server Workloads
   *
   * @remarks
   * Get a page of Server Workloads.
   *
   * @returns Page of Server Workloads
   *
   * @throws {@link ServerWorkload.GetServerWorkloadsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServerWorkloads(
    request: ServerWorkload.GetServerWorkloadsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ServerWorkloadListDto, ServerWorkload.GetServerWorkloadsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/server-workloads"),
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
        success: { kind: "json", schema: serverWorkloadListDtoInternalSchema },
        errorFactory: ServerWorkload.GetServerWorkloadsError,
      },
      options,
    );
  }

  /**
   * Patch a Server Workload
   *
   * @remarks
   * Patch a Server Workload.
   *
   * @returns Patched Server Workload
   *
   * @throws {@link ServerWorkload.PatchServerWorkloadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchServerWorkload(
    request: ServerWorkload.PatchServerWorkloadRequest,
    options?: RequestOptions,
  ): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.PatchServerWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/server-workloads/{id}"),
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
          schema: s.optional(s.lazy(() => entityPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: serverWorkloadExternalDtoInternalSchema },
        errorFactory: ServerWorkload.PatchServerWorkloadError,
      },
      options,
    );
  }

  /**
   * Create a Server Workload
   *
   * @remarks
   * Create a Server Workload.
   *
   * @returns Created Server Workload
   *
   * @throws {@link ServerWorkload.PostServerWorkloadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postServerWorkload(
    request: ServerWorkload.PostServerWorkloadRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.PostServerWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/server-workloads"),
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
          schema: s.optional(s.lazy(() => serverWorkloadExternalDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: serverWorkloadExternalDtoInternalSchema },
        errorFactory: ServerWorkload.PostServerWorkloadError,
      },
      options,
    );
  }

  /**
   * Update a Server Workload
   *
   * @remarks
   * Update a Server Workload.
   *
   * @returns Updated Server Workload
   *
   * @throws {@link ServerWorkload.PutServerWorkloadError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putServerWorkload(
    request: ServerWorkload.PutServerWorkloadRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ServerWorkloadExternalDto, ServerWorkload.PutServerWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/server-workloads"),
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
          schema: s.optional(s.lazy(() => serverWorkloadExternalDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: serverWorkloadExternalDtoInternalSchema },
        errorFactory: ServerWorkload.PutServerWorkloadError,
      },
      options,
    );
  }
}

export namespace ServerWorkload {
  export type DeleteServerWorkloadRequest = {
    /** ID of Server Workload */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteServerWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServerWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetServerWorkloadRequest = {
    /** ID of Server Workload */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetServerWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServerWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetServerWorkloadsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    xAembitResourceSet?: string;
  };

  export class GetServerWorkloadsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServerWorkloadsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchServerWorkloadRequest = {
    /** ID of Server Workload */
    id: string;
    xAembitResourceSet?: string;
    /** EntityPatchDTO */
    body?: EntityPatchDto;
  };

  export class PatchServerWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchServerWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostServerWorkloadRequest = {
    xAembitResourceSet?: string;
    /** ServerWorkloadExternalDTO */
    body?: ServerWorkloadExternalDto;
  };

  export class PostServerWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostServerWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutServerWorkloadRequest = {
    xAembitResourceSet?: string;
    /** ServerWorkloadExternalDTO */
    body?: ServerWorkloadExternalDto;
  };

  export class PutServerWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutServerWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
