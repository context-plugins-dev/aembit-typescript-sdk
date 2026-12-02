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
  resourceSetDtoListDtoInternalSchema,
  type ResourceSetDtoListDto,
} from "../models/resource-set-dto-list-dto.js";
import { resourceSetDtoInternalSchema, type ResourceSetDto } from "../models/resource-set-dto.js";
import {
  resourceSetPatchDtoInternalSchema,
  type ResourceSetPatchDto,
} from "../models/resource-set-patch-dto.js";
import type { Servers } from "../servers.js";

export class ResourceSet {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Resource Set
   *
   * @remarks
   * Delete a Resource Set identified by its ID.
   *
   * @returns Successfully deleted Resource Set
   *
   * @throws {@link ResourceSet.DeleteResourceSetIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourceSetIntegration(
    request: ResourceSet.DeleteResourceSetIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourceSet.DeleteResourceSetIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/resource-sets/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourceSet.DeleteResourceSetIntegrationError,
      },
      options,
    );
  }

  /**
   * Get a Resource Set
   *
   * @remarks
   * Get a Resource Set identified by its ID.
   *
   * @returns Resource Set
   *
   * @throws {@link ResourceSet.GetResourceSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceSet(
    request: ResourceSet.GetResourceSetRequest,
    options?: RequestOptions,
  ): ApiPromise<ResourceSetDto, ResourceSet.GetResourceSetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/resource-sets/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: resourceSetDtoInternalSchema },
        errorFactory: ResourceSet.GetResourceSetError,
      },
      options,
    );
  }

  /**
   * Get a page of Resource Sets
   *
   * @remarks
   * Get a page of Resource Sets.
   *
   * @returns Page of Resource Sets
   *
   * @throws {@link ResourceSet.GetResourceSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceSets(
    request: ResourceSet.GetResourceSetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ResourceSetDtoListDto, ResourceSet.GetResourceSetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/resource-sets"),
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
        success: { kind: "json", schema: resourceSetDtoListDtoInternalSchema },
        errorFactory: ResourceSet.GetResourceSetsError,
      },
      options,
    );
  }

  /**
   * Patch a Resource Set
   *
   * @remarks
   * Patch a Resource Set identified by its ID.
   *
   * @returns Patched Resource Set
   *
   * @throws {@link ResourceSet.PatchResourceSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchResourceSet(
    request: ResourceSet.PatchResourceSetRequest,
    options?: RequestOptions,
  ): ApiPromise<ResourceSetDto, ResourceSet.PatchResourceSetError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/resource-sets/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceSetPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: resourceSetDtoInternalSchema },
        errorFactory: ResourceSet.PatchResourceSetError,
      },
      options,
    );
  }

  /**
   * Create a Resource Set
   *
   * @remarks
   * Create a Resource Set.
   *
   * @returns Created Resource Set
   *
   * @throws {@link ResourceSet.PostResourceSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postResourceSet(
    request: ResourceSet.PostResourceSetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ResourceSetDto, ResourceSet.PostResourceSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/resource-sets"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceSetDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: resourceSetDtoInternalSchema },
        errorFactory: ResourceSet.PostResourceSetError,
      },
      options,
    );
  }

  /**
   * Update a Resource Set
   *
   * @remarks
   * Update a Resource Set.
   *
   * @returns Updated Resource Set
   *
   * @throws {@link ResourceSet.PutResourceSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourceSet(
    request: ResourceSet.PutResourceSetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ResourceSetDto, ResourceSet.PutResourceSetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/resource-sets"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceSetDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: resourceSetDtoInternalSchema },
        errorFactory: ResourceSet.PutResourceSetError,
      },
      options,
    );
  }
}

export namespace ResourceSet {
  export type DeleteResourceSetIntegrationRequest = {
    /** ID of Resource Set */
    id: string;
  };

  export class DeleteResourceSetIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourceSetIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetResourceSetRequest = {
    /** ID of Resource Set */
    id: string;
  };

  export class GetResourceSetError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetResourceSetsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetResourceSetsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceSetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchResourceSetRequest = {
    /** ID of Resource Set */
    id: string;
    /** ResourceSetPatchDTO */
    body?: ResourceSetPatchDto;
  };

  export class PatchResourceSetError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchResourceSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostResourceSetRequest = {
    /** ResourceSetDTO */
    body?: ResourceSetDto;
  };

  export class PostResourceSetError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostResourceSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutResourceSetRequest = {
    /** ResourceSetDTO */
    body?: ResourceSetDto;
  };

  export class PutResourceSetError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourceSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
