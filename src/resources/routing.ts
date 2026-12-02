import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { routingDtoListDtoInternalSchema, type RoutingDtoListDto } from "../models/routing-dto-list-dto.js";
import { routingDtoInternalSchema, type RoutingDto } from "../models/routing-dto.js";
import { routingPatchDtoInternalSchema, type RoutingPatchDto } from "../models/routing-patch-dto.js";
import type { Servers } from "../servers.js";

export class Routing {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get a Routing
   *
   * @remarks
   * Get a Routing identified by its ID.
   *
   * @returns Routing
   *
   * @throws {@link Routing.GetRoutingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRouting(
    request: Routing.GetRoutingRequest,
    options?: RequestOptions,
  ): ApiPromise<RoutingDto, Routing.GetRoutingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/routings/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: routingDtoInternalSchema },
        errorFactory: Routing.GetRoutingError,
      },
      options,
    );
  }

  /**
   * Get a page of Routings
   *
   * @remarks
   * Get a page of Routings.
   *
   * @returns Page of Routings
   *
   * @throws {@link Routing.GetRoutingsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoutings(
    request: Routing.GetRoutingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RoutingDtoListDto, Routing.GetRoutingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/routings"),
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
        success: { kind: "json", schema: routingDtoListDtoInternalSchema },
        errorFactory: Routing.GetRoutingsError,
      },
      options,
    );
  }

  /**
   * Patch a Routing
   *
   * @remarks
   * Patch a Routing identified by its ID.
   *
   * @returns Patched Routing
   *
   * @throws {@link Routing.PatchRoutingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchRouting(
    request: Routing.PatchRoutingRequest,
    options?: RequestOptions,
  ): ApiPromise<RoutingDto, Routing.PatchRoutingError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/routings/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: routingDtoInternalSchema },
        errorFactory: Routing.PatchRoutingError,
      },
      options,
    );
  }

  /**
   * Create a Routing
   *
   * @remarks
   * Create a Routing.
   *
   * @returns Created Routing
   *
   * @throws {@link Routing.PostRoutingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postRouting(
    request: Routing.PostRoutingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RoutingDto, Routing.PostRoutingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/routings"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: routingDtoInternalSchema },
        errorFactory: Routing.PostRoutingError,
      },
      options,
    );
  }

  /**
   * Update a Routing
   *
   * @remarks
   * Update a Routing.
   *
   * @returns Updated Routing
   *
   * @throws {@link Routing.PutRoutingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRouting(
    request: Routing.PutRoutingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RoutingDto, Routing.PutRoutingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/routings"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: routingDtoInternalSchema },
        errorFactory: Routing.PutRoutingError,
      },
      options,
    );
  }
}

export namespace Routing {
  export type GetRoutingRequest = {
    /** ID of Routing */
    id: string;
  };

  export class GetRoutingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoutingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetRoutingsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetRoutingsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoutingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchRoutingRequest = {
    /** ID of Routing */
    id: string;
    /** RoutingPatchDTO */
    body?: RoutingPatchDto;
  };

  export class PatchRoutingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchRoutingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostRoutingRequest = {
    /** RoutingDTO */
    body?: RoutingDto;
  };

  export class PostRoutingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostRoutingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutRoutingRequest = {
    /** RoutingDTO */
    body?: RoutingDto;
  };

  export class PutRoutingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRoutingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
