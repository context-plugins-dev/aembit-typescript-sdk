import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  discoveryIntegrationDtoInternalSchema,
  type DiscoveryIntegrationDto,
} from "../models/discovery-integration-dto.js";
import {
  discoveryIntegrationListDtoInternalSchema,
  type DiscoveryIntegrationListDto,
} from "../models/discovery-integration-list-dto.js";
import {
  discoveryIntegrationPatchDtoInternalSchema,
  type DiscoveryIntegrationPatchDto,
} from "../models/discovery-integration-patch-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class DiscoveryIntegration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an Integration
   *
   * @remarks
   * Delete an Integration as identified by its ID.
   *
   * @returns Successfully deleted Integration
   *
   * @throws {@link DiscoveryIntegration.DeleteDiscoveryIntegrationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDiscoveryIntegration(
    request: DiscoveryIntegration.DeleteDiscoveryIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DiscoveryIntegration.DeleteDiscoveryIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/discovery-integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DiscoveryIntegration.DeleteDiscoveryIntegrationError,
      },
      options,
    );
  }

  /**
   * Get an Integration
   *
   * @remarks
   * Get an Integration.
   *
   * @returns Integration
   *
   * @throws {@link DiscoveryIntegration.GetDiscoveryIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDiscoveryIntegration(
    request: DiscoveryIntegration.GetDiscoveryIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.GetDiscoveryIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/discovery-integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: discoveryIntegrationDtoInternalSchema },
        errorFactory: DiscoveryIntegration.GetDiscoveryIntegrationError,
      },
      options,
    );
  }

  /**
   * Get a page of Integrations
   *
   * @remarks
   * Get a page of Integrations.
   *
   * @returns Page of Integrations
   *
   * @throws {@link DiscoveryIntegration.GetDiscoveryIntegrationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDiscoveryIntegrations(
    request: DiscoveryIntegration.GetDiscoveryIntegrationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DiscoveryIntegrationListDto, DiscoveryIntegration.GetDiscoveryIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/discovery-integrations"),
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
        success: { kind: "json", schema: discoveryIntegrationListDtoInternalSchema },
        errorFactory: DiscoveryIntegration.GetDiscoveryIntegrationsError,
      },
      options,
    );
  }

  /**
   * Patch an Integration
   *
   * @remarks
   * Patch an Integration as identified by its ID.
   *
   * @returns Patched Integration
   *
   * @throws {@link DiscoveryIntegration.PatchDiscoveryIntegrationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchDiscoveryIntegration(
    request: DiscoveryIntegration.PatchDiscoveryIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.PatchDiscoveryIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/discovery-integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => discoveryIntegrationPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: discoveryIntegrationDtoInternalSchema },
        errorFactory: DiscoveryIntegration.PatchDiscoveryIntegrationError,
      },
      options,
    );
  }

  /**
   * Create an Integration
   *
   * @remarks
   * Create an Integration.
   *
   * @returns Created Integration
   *
   * @throws {@link DiscoveryIntegration.PostDiscoveryIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postDiscoveryIntegration(
    request: DiscoveryIntegration.PostDiscoveryIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.PostDiscoveryIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/discovery-integrations"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => discoveryIntegrationDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: discoveryIntegrationDtoInternalSchema },
        errorFactory: DiscoveryIntegration.PostDiscoveryIntegrationError,
      },
      options,
    );
  }

  /**
   * Update an Integration
   *
   * @remarks
   * Update an Integration.
   *
   * @returns Updated Integration
   *
   * @throws {@link DiscoveryIntegration.PutDiscoveryIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putDiscoveryIntegration(
    request: DiscoveryIntegration.PutDiscoveryIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DiscoveryIntegrationDto, DiscoveryIntegration.PutDiscoveryIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/discovery-integrations"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => discoveryIntegrationDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: discoveryIntegrationDtoInternalSchema },
        errorFactory: DiscoveryIntegration.PutDiscoveryIntegrationError,
      },
      options,
    );
  }
}

export namespace DiscoveryIntegration {
  export type DeleteDiscoveryIntegrationRequest = {
    /** ID of Integration */
    id: string;
  };

  export class DeleteDiscoveryIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDiscoveryIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetDiscoveryIntegrationRequest = {
    /** ID of Integration */
    id: string;
  };

  export class GetDiscoveryIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDiscoveryIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetDiscoveryIntegrationsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
  };

  export class GetDiscoveryIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDiscoveryIntegrationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchDiscoveryIntegrationRequest = {
    /** ID of Integration */
    id: string;
    /** DiscoveryIntegrationPatchDTO */
    body?: DiscoveryIntegrationPatchDto;
  };

  export class PatchDiscoveryIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchDiscoveryIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostDiscoveryIntegrationRequest = {
    /** DiscoveryIntegrationDTO */
    body?: DiscoveryIntegrationDto;
  };

  export class PostDiscoveryIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostDiscoveryIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutDiscoveryIntegrationRequest = {
    /** DiscoveryIntegrationDTO */
    body?: DiscoveryIntegrationDto;
  };

  export class PutDiscoveryIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDiscoveryIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
