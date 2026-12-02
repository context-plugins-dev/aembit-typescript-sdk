import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import {
  standaloneCertificatePatchDtoInternalSchema,
  type StandaloneCertificatePatchDto,
} from "../models/standalone-certificate-patch-dto.js";
import {
  standaloneCertificateRequestDtoInternalSchema,
  type StandaloneCertificateRequestDto,
} from "../models/standalone-certificate-request-dto.js";
import {
  standaloneCertificateResponseDtoListDtoInternalSchema,
  type StandaloneCertificateResponseDtoListDto,
} from "../models/standalone-certificate-response-dto-list-dto.js";
import {
  standaloneCertificateResponseDtoInternalSchema,
  type StandaloneCertificateResponseDto,
} from "../models/standalone-certificate-response-dto.js";
import type { Servers } from "../servers.js";

export class StandaloneCertificateAuthority {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Standalone Certificate Authority
   *
   * @remarks
   * Delete a Standalone Certificate Authority identified by its ID.
   *
   * @returns Successfully deleted Standalone Certificate Authority
   *
   * @throws {@link StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStandaloneCertificateAuthority(
    request: StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/certificate-authorities/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StandaloneCertificateAuthority.DeleteStandaloneCertificateAuthorityError,
      },
      options,
    );
  }

  /**
   * Get a page of Standalone Certificate Authorities
   *
   * @remarks
   * Get a page of Standalone Certificate Authorities.
   *
   * @returns Page of Standalone Certificate Authorities
   *
   * @throws {@link StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStandaloneCertificateAuthorities(
    request: StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StandaloneCertificateResponseDtoListDto,
    StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/certificate-authorities"),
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
        success: { kind: "json", schema: standaloneCertificateResponseDtoListDtoInternalSchema },
        errorFactory: StandaloneCertificateAuthority.GetStandaloneCertificateAuthoritiesError,
      },
      options,
    );
  }

  /**
   * Get a Standalone Certificate Authority
   *
   * @remarks
   * Get a Standalone Certificate Authority identified by its ID.
   *
   * @returns Standalone Certificate Authority
   *
   * @throws {@link StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStandaloneCertificateAuthority(
    request: StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityRequest,
    options?: RequestOptions,
  ): ApiPromise<
    StandaloneCertificateResponseDto,
    StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/certificate-authorities/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: standaloneCertificateResponseDtoInternalSchema },
        errorFactory: StandaloneCertificateAuthority.GetStandaloneCertificateAuthorityError,
      },
      options,
    );
  }

  /**
   * Patch a Standalone Certificate Authority
   *
   * @remarks
   * Patch a Standalone Certificate Authority identified by its ID.
   *
   * @returns Patched Standalone Certificate Authority
   *
   * @throws {@link StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchStandaloneCertificateAuthority(
    request: StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityRequest,
    options?: RequestOptions,
  ): ApiPromise<
    StandaloneCertificateResponseDto,
    StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/certificate-authorities/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => standaloneCertificatePatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: standaloneCertificateResponseDtoInternalSchema },
        errorFactory: StandaloneCertificateAuthority.PatchStandaloneCertificateAuthorityError,
      },
      options,
    );
  }

  /**
   * Create a Standalone Certificate Authority
   *
   * @remarks
   * Create a Standalone Certificate Authority.
   *
   * @returns Created Standalone Certificate Authority
   *
   * @throws {@link StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postStandaloneCertificateAuthority(
    request: StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StandaloneCertificateResponseDto,
    StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/certificate-authorities"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => standaloneCertificateRequestDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: standaloneCertificateResponseDtoInternalSchema },
        errorFactory: StandaloneCertificateAuthority.PostStandaloneCertificateAuthorityError,
      },
      options,
    );
  }

  /**
   * Update a Standalone Certificate Authority
   *
   * @remarks
   * Update a Standalone Certificate Authority.
   *
   * @returns Updated Standalone Certificate Authority
   *
   * @throws {@link StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putStandaloneCertificateAuthority(
    request: StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StandaloneCertificateResponseDto,
    StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/certificate-authorities"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => standaloneCertificateRequestDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: standaloneCertificateResponseDtoInternalSchema },
        errorFactory: StandaloneCertificateAuthority.PutStandaloneCertificateAuthorityError,
      },
      options,
    );
  }
}

export namespace StandaloneCertificateAuthority {
  export type DeleteStandaloneCertificateAuthorityRequest = {
    /** ID of Standalone Certificate Authority */
    id: string;
  };

  export class DeleteStandaloneCertificateAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStandaloneCertificateAuthorityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetStandaloneCertificateAuthoritiesRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetStandaloneCertificateAuthoritiesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStandaloneCertificateAuthoritiesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetStandaloneCertificateAuthorityRequest = {
    /** ID of Standalone Certificate Authority */
    id: string;
  };

  export class GetStandaloneCertificateAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStandaloneCertificateAuthorityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchStandaloneCertificateAuthorityRequest = {
    /** ID of Standalone Certificate Authority */
    id: string;
    /** StandaloneCertificatePatchDTO */
    body?: StandaloneCertificatePatchDto;
  };

  export class PatchStandaloneCertificateAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchStandaloneCertificateAuthorityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostStandaloneCertificateAuthorityRequest = {
    /** StandaloneCertificateDTO */
    body?: StandaloneCertificateRequestDto;
  };

  export class PostStandaloneCertificateAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostStandaloneCertificateAuthorityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutStandaloneCertificateAuthorityRequest = {
    /** StandaloneCertificateDTO */
    body?: StandaloneCertificateRequestDto;
  };

  export class PutStandaloneCertificateAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutStandaloneCertificateAuthorityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
