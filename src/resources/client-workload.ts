import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  clientIdentifierExternalDtoSchema,
  type ClientIdentifierExternalDto,
} from "../models/client-identifier-external-dto.js";
import {
  clientWorkloadExternalDtoInternalSchema,
  type ClientWorkloadExternalDto,
} from "../models/client-workload-external-dto.js";
import {
  clientWorkloadListDtoInternalSchema,
  type ClientWorkloadListDto,
} from "../models/client-workload-list-dto.js";
import {
  clientWorkloadPatchDtoInternalSchema,
  type ClientWorkloadPatchDto,
} from "../models/client-workload-patch-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class ClientWorkload {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Client Workload
   *
   * @remarks
   * Delete a Client Workload identified by its ID.
   *
   * @returns Successfully deleted Client Workload
   *
   * @throws {@link ClientWorkload.DeleteClientWorkloadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteClientWorkload(
    request: ClientWorkload.DeleteClientWorkloadRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClientWorkload.DeleteClientWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/client-workloads/{id}"),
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
        errorFactory: ClientWorkload.DeleteClientWorkloadError,
      },
      options,
    );
  }

  /**
   * Get Client Identifier List
   *
   * @remarks
   * Get list of client identifier objects
   *
   * @returns Client Identifiers
   *
   * @throws {@link ClientWorkload.GetClientIdentifiersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClientIdentifiers(
    options?: RequestOptions,
  ): ApiPromise<ClientIdentifierExternalDto[], ClientWorkload.GetClientIdentifiersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/client-workloads/identifiers"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => clientIdentifierExternalDtoSchema)) },
        errorFactory: ClientWorkload.GetClientIdentifiersError,
      },
      options,
    );
  }

  /**
   * Get a Client Workload
   *
   * @remarks
   * Get a Client Workload identified by its ID.
   *
   * @returns Client Workload
   *
   * @throws {@link ClientWorkload.GetClientWorkloadError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClientWorkload(
    request: ClientWorkload.GetClientWorkloadRequest,
    options?: RequestOptions,
  ): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.GetClientWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/client-workloads/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: clientWorkloadExternalDtoInternalSchema },
        errorFactory: ClientWorkload.GetClientWorkloadError,
      },
      options,
    );
  }

  /**
   * Get a page of Client Workloads
   *
   * @remarks
   * Get a page of Client Workloads.
   *
   * @returns Page of Client Workloads
   *
   * @throws {@link ClientWorkload.GetClientWorkloadsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClientWorkloads(
    request: ClientWorkload.GetClientWorkloadsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ClientWorkloadListDto, ClientWorkload.GetClientWorkloadsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/client-workloads"),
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
        success: { kind: "json", schema: clientWorkloadListDtoInternalSchema },
        errorFactory: ClientWorkload.GetClientWorkloadsError,
      },
      options,
    );
  }

  /**
   * Patch a Client Workload
   *
   * @remarks
   * Patch a Client Workload.
   *
   * @returns Patched Client Workload
   *
   * @throws {@link ClientWorkload.PatchClientWorkloadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchClientWorkload(
    request: ClientWorkload.PatchClientWorkloadRequest,
    options?: RequestOptions,
  ): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.PatchClientWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/client-workloads/{id}"),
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
          schema: s.optional(s.lazy(() => clientWorkloadPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: clientWorkloadExternalDtoInternalSchema },
        errorFactory: ClientWorkload.PatchClientWorkloadError,
      },
      options,
    );
  }

  /**
   * Create a Client Workload
   *
   * @remarks
   * Create a Client Workload.
   *
   * @returns Created Client Workload
   *
   * @throws {@link ClientWorkload.PostClientWorkloadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postClientWorkload(
    request: ClientWorkload.PostClientWorkloadRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.PostClientWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/client-workloads"),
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
          schema: s.optional(s.lazy(() => clientWorkloadExternalDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: clientWorkloadExternalDtoInternalSchema },
        errorFactory: ClientWorkload.PostClientWorkloadError,
      },
      options,
    );
  }

  /**
   * Update a Client Workload
   *
   * @remarks
   * Update a Client Workload.
   *
   * @returns Updated Client Workload
   *
   * @throws {@link ClientWorkload.PutClientWorkloadError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putClientWorkload(
    request: ClientWorkload.PutClientWorkloadRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ClientWorkloadExternalDto, ClientWorkload.PutClientWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/client-workloads"),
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
          schema: s.optional(s.lazy(() => clientWorkloadExternalDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: clientWorkloadExternalDtoInternalSchema },
        errorFactory: ClientWorkload.PutClientWorkloadError,
      },
      options,
    );
  }
}

export namespace ClientWorkload {
  export type DeleteClientWorkloadRequest = {
    /** ID of Client Workload */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteClientWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClientWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export class GetClientIdentifiersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error401", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetClientIdentifiersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetClientWorkloadRequest = {
    /** ID of Client Workload */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetClientWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClientWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetClientWorkloadsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    xAembitResourceSet?: string;
  };

  export class GetClientWorkloadsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClientWorkloadsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchClientWorkloadRequest = {
    /** ID of Client Workload */
    id: string;
    xAembitResourceSet?: string;
    /** ClientWorkloadPatchDTO */
    body?: ClientWorkloadPatchDto;
  };

  export class PatchClientWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchClientWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostClientWorkloadRequest = {
    xAembitResourceSet?: string;
    /** ClientWorkloadExternalDTO */
    body?: ClientWorkloadExternalDto;
  };

  export class PostClientWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostClientWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutClientWorkloadRequest = {
    xAembitResourceSet?: string;
    /** ClientWorkloadExternalDTO */
    body?: ClientWorkloadExternalDto;
  };

  export class PutClientWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutClientWorkloadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
