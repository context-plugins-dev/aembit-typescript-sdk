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
  integrationDtoIntegrationListDtoInternalSchema,
  type IntegrationDtoIntegrationListDto,
} from "../models/integration-dto-integration-list-dto.js";
import { integrationDtoInternalSchema, type IntegrationDto } from "../models/integration-dto.js";
import {
  integrationPatchDtoInternalSchema,
  type IntegrationPatchDto,
} from "../models/integration-patch-dto.js";
import type { Servers } from "../servers.js";

export class IntegrationApi {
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
   * @throws {@link IntegrationApi.DeleteIntegrationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegration(
    request: IntegrationApi.DeleteIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, IntegrationApi.DeleteIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/integrations/{id}"),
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
        errorFactory: IntegrationApi.DeleteIntegrationError,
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
   * @throws {@link IntegrationApi.GetIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegration(
    request: IntegrationApi.GetIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<IntegrationDto, IntegrationApi.GetIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: integrationDtoInternalSchema },
        errorFactory: IntegrationApi.GetIntegrationError,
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
   * @throws {@link IntegrationApi.GetIntegrationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegrations(
    request: IntegrationApi.GetIntegrationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<IntegrationDtoIntegrationListDto, IntegrationApi.GetIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/integrations"),
        auth: noneAuth,
        pathParams: [],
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
        success: { kind: "json", schema: integrationDtoIntegrationListDtoInternalSchema },
        errorFactory: IntegrationApi.GetIntegrationsError,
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
   * @throws {@link IntegrationApi.PatchIntegrationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchIntegration(
    request: IntegrationApi.PatchIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<IntegrationDto, IntegrationApi.PatchIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/integrations/{id}"),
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
          schema: s.optional(s.lazy(() => integrationPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: integrationDtoInternalSchema },
        errorFactory: IntegrationApi.PatchIntegrationError,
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
   * @throws {@link IntegrationApi.PostIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postIntegration(
    request: IntegrationApi.PostIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<IntegrationDto, IntegrationApi.PostIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/integrations"),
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
          schema: s.optional(s.lazy(() => integrationDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: integrationDtoInternalSchema },
        errorFactory: IntegrationApi.PostIntegrationError,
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
   * @throws {@link IntegrationApi.PutIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putIntegration(
    request: IntegrationApi.PutIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<IntegrationDto, IntegrationApi.PutIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/integrations"),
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
          schema: s.optional(s.lazy(() => integrationDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: integrationDtoInternalSchema },
        errorFactory: IntegrationApi.PutIntegrationError,
      },
      options,
    );
  }
}

export namespace IntegrationApi {
  export type DeleteIntegrationRequest = {
    /** ID of Integration */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetIntegrationRequest = {
    /** ID of Integration */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetIntegrationsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    xAembitResourceSet?: string;
  };

  export class GetIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchIntegrationRequest = {
    /** ID of Integration */
    id: string;
    xAembitResourceSet?: string;
    /** IntegrationPatchDTO */
    body?: IntegrationPatchDto;
  };

  export class PatchIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostIntegrationRequest = {
    xAembitResourceSet?: string;
    /** IntegrationDTO */
    body?: IntegrationDto;
  };

  export class PostIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutIntegrationRequest = {
    xAembitResourceSet?: string;
    /** IntegrationDTO */
    body?: IntegrationDto;
  };

  export class PutIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
