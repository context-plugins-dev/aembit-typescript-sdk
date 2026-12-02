import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { trustProviderDtoInternalSchema, type TrustProviderDto } from "../models/trust-provider-dto.js";
import {
  trustProviderListDtoInternalSchema,
  type TrustProviderListDto,
} from "../models/trust-provider-list-dto.js";
import {
  trustProviderPatchDtoInternalSchema,
  type TrustProviderPatchDto,
} from "../models/trust-provider-patch-dto.js";
import type { Servers } from "../servers.js";

export class TrustProvider {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Trust Provider
   *
   * @remarks
   * Delete a Trust Provider identified by its ID.
   *
   * @returns Successfully deleted Trust Provider
   *
   * @throws {@link TrustProvider.DeleteTrustProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTrustProvider(
    request: TrustProvider.DeleteTrustProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustProvider.DeleteTrustProviderError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/trust-providers/{id}"),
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
        errorFactory: TrustProvider.DeleteTrustProviderError,
      },
      options,
    );
  }

  /**
   * Get a Trust Provider
   *
   * @remarks
   * Get a Trust Provider identified by its ID.
   *
   * @returns Trust Provider
   *
   * @throws {@link TrustProvider.GetTrustProviderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTrustProvider(
    request: TrustProvider.GetTrustProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustProviderDto, TrustProvider.GetTrustProviderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trust-providers/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustProviderDtoInternalSchema },
        errorFactory: TrustProvider.GetTrustProviderError,
      },
      options,
    );
  }

  /**
   * Get a page of Trust Providers
   *
   * @remarks
   * Get a page of Trust Providers.
   *
   * @returns Page of Trust Providers
   *
   * @throws {@link TrustProvider.GetTrustProvidersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTrustProviders(
    request: TrustProvider.GetTrustProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TrustProviderListDto, TrustProvider.GetTrustProvidersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trust-providers"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
          { name: "group-by", value: request.groupBy, schema: s.optional(s.string()) },
          { name: "active", value: request.active, schema: s.optional(s.boolean()) },
        ],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustProviderListDtoInternalSchema },
        errorFactory: TrustProvider.GetTrustProvidersError,
      },
      options,
    );
  }

  /**
   * Patch a Trust Provider
   *
   * @remarks
   * Patch a Trust Provider.
   *
   * @returns Patched Trust Provider
   *
   * @throws {@link TrustProvider.PatchTrustProviderError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchTrustProvider(
    request: TrustProvider.PatchTrustProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustProviderDto, TrustProvider.PatchTrustProviderError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/trust-providers/{id}"),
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
          schema: s.optional(s.lazy(() => trustProviderPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: trustProviderDtoInternalSchema },
        errorFactory: TrustProvider.PatchTrustProviderError,
      },
      options,
    );
  }

  /**
   * Create a Trust Provider
   *
   * @remarks
   * Create a Trust Provider.
   *
   * @returns Created Trust Provider
   *
   * @throws {@link TrustProvider.PostTrustProviderError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postTrustProvider(
    request: TrustProvider.PostTrustProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TrustProviderDto, TrustProvider.PostTrustProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/trust-providers"),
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
          schema: s.optional(s.lazy(() => trustProviderDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: trustProviderDtoInternalSchema },
        errorFactory: TrustProvider.PostTrustProviderError,
      },
      options,
    );
  }

  /**
   * Update a Trust Provider
   *
   * @remarks
   * Update a Trust Provider.
   *
   * @returns Updated Trust Provider
   *
   * @throws {@link TrustProvider.PutTrustProviderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putTrustProvider(
    request: TrustProvider.PutTrustProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TrustProviderDto, TrustProvider.PutTrustProviderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/trust-providers"),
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
          schema: s.optional(s.lazy(() => trustProviderDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: trustProviderDtoInternalSchema },
        errorFactory: TrustProvider.PutTrustProviderError,
      },
      options,
    );
  }
}

export namespace TrustProvider {
  export type DeleteTrustProviderRequest = {
    /** ID of Trust Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteTrustProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrustProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetTrustProviderRequest = {
    /** ID of Trust Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetTrustProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetTrustProvidersRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    active?: boolean;
    xAembitResourceSet?: string;
  };

  export class GetTrustProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustProvidersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchTrustProviderRequest = {
    /** ID of Trust Provider */
    id: string;
    xAembitResourceSet?: string;
    /** TrustProviderPatchDTO */
    body?: TrustProviderPatchDto;
  };

  export class PatchTrustProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchTrustProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostTrustProviderRequest = {
    xAembitResourceSet?: string;
    /** TrustProviderDTO */
    body?: TrustProviderDto;
  };

  export class PostTrustProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostTrustProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutTrustProviderRequest = {
    xAembitResourceSet?: string;
    /** TrustProviderDTO */
    body?: TrustProviderDto;
  };

  export class PutTrustProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutTrustProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
