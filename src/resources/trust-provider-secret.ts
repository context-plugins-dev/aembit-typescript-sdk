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
  trustProviderSecretDtoListDtoSchema,
  type TrustProviderSecretDtoListDto,
} from "../models/trust-provider-secret-dto-list-dto.js";
import {
  trustProviderSecretDtoSchema,
  type TrustProviderSecretDto,
} from "../models/trust-provider-secret-dto.js";
import {
  trustProviderSecretSlimDtoInternalSchema,
  type TrustProviderSecretSlimDto,
} from "../models/trust-provider-secret-slim-dto.js";
import type { Servers } from "../servers.js";

export class TrustProviderSecret {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Trust Provider Secret
   *
   * @remarks
   * Delete a Trust Provider Secret identified by its ID.
   *
   * @returns Successfully deleted Trust Provider Secret
   *
   * @throws {@link TrustProviderSecret.DeleteTrustProviderSecretError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTrustProviderSecret(
    request: TrustProviderSecret.DeleteTrustProviderSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustProviderSecret.DeleteTrustProviderSecretError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/trust-providers/{tpId}/secrets/{secretId}"),
        auth: noneAuth,
        pathParams: [
          { name: "tpId", value: request.tpId, schema: s.string() },
          { name: "secretId", value: request.secretId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustProviderSecret.DeleteTrustProviderSecretError,
      },
      options,
    );
  }

  /**
   * Get a Trust Provider Secret
   *
   * @remarks
   * Get a Trust Provider Secret identified by its ID.
   *
   * @returns Trust Provider
   *
   * @throws {@link TrustProviderSecret.GetTrustProviderSecretError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTrustProviderSecret(
    request: TrustProviderSecret.GetTrustProviderSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustProviderDto, TrustProviderSecret.GetTrustProviderSecretError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trust-providers/{tpId}/secrets/{secretId}"),
        auth: noneAuth,
        pathParams: [
          { name: "tpId", value: request.tpId, schema: s.string() },
          { name: "secretId", value: request.secretId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustProviderDtoInternalSchema },
        errorFactory: TrustProviderSecret.GetTrustProviderSecretError,
      },
      options,
    );
  }

  /**
   * Get a page of Trust Provider Secrets
   *
   * @remarks
   * Get a page of Trust Provider Secrets.
   *
   * @returns Page of Trust Providers Secrets
   *
   * @throws {@link TrustProviderSecret.GetTrustProvidersSecretsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTrustProvidersSecrets(
    request: TrustProviderSecret.GetTrustProvidersSecretsRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustProviderSecretDtoListDto, TrustProviderSecret.GetTrustProvidersSecretsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trust-providers/{tpId}/secrets"),
        auth: noneAuth,
        pathParams: [{ name: "tpId", value: request.tpId, schema: s.string() }],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustProviderSecretDtoListDtoSchema },
        errorFactory: TrustProviderSecret.GetTrustProvidersSecretsError,
      },
      options,
    );
  }

  /**
   * Create a Trust Provider Secret
   *
   * @remarks
   * Create a Trust Provider Secret.
   *
   * @returns Created Trust Provider Secret
   *
   * @throws {@link TrustProviderSecret.PostTrustProviderSecretError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postTrustProviderSecret(
    request: TrustProviderSecret.PostTrustProviderSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustProviderSecretDto, TrustProviderSecret.PostTrustProviderSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/trust-providers/{tpId}/secrets"),
        auth: noneAuth,
        pathParams: [{ name: "tpId", value: request.tpId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => trustProviderSecretSlimDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: trustProviderSecretDtoSchema },
        errorFactory: TrustProviderSecret.PostTrustProviderSecretError,
      },
      options,
    );
  }
}

export namespace TrustProviderSecret {
  export type DeleteTrustProviderSecretRequest = {
    /** ID of Trust Provider */
    tpId: string;
    /** ID of Trust Provider Secret */
    secretId: string;
    xAembitResourceSet?: string;
  };

  export class DeleteTrustProviderSecretError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrustProviderSecretError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetTrustProviderSecretRequest = {
    /** ID of Trust Provider */
    tpId: string;
    /** ID of Trust Provider Secret */
    secretId: string;
    xAembitResourceSet?: string;
  };

  export class GetTrustProviderSecretError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustProviderSecretError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetTrustProvidersSecretsRequest = {
    /** ID of Trust Provider */
    tpId: string;
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    xAembitResourceSet?: string;
  };

  export class GetTrustProvidersSecretsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustProvidersSecretsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostTrustProviderSecretRequest = {
    /** ID of Trust Provider */
    tpId: string;
    xAembitResourceSet?: string;
    /** TrustProviderDTO */
    body?: TrustProviderSecretSlimDto;
  };

  export class PostTrustProviderSecretError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostTrustProviderSecretError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
