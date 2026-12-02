import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { policyDtoInternalSchema, type PolicyDto } from "../models/policy-dto.js";
import { policyExternalDtoInternalSchema, type PolicyExternalDto } from "../models/policy-external-dto.js";
import { policyListDtoInternalSchema, type PolicyListDto } from "../models/policy-list-dto.js";
import { policyNoteDtoInternalSchema, type PolicyNoteDto } from "../models/policy-note-dto.js";
import { policyPatchDtoInternalSchema, type PolicyPatchDto } from "../models/policy-patch-dto.js";
import type { Servers } from "../servers.js";

export class AccessPolicyDeprecated {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an Access Policy
   *
   * @remarks
   * Delete an Access Policy.
   *
   * @returns Deleted the Access Policy
   *
   * @throws {@link AccessPolicyDeprecated.DeleteAccessPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessPolicy(
    request: AccessPolicyDeprecated.DeleteAccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicyDeprecated.DeleteAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/access-policies/{id}"),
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
        errorFactory: AccessPolicyDeprecated.DeleteAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Get a page of Access Policies
   *
   * @remarks
   * Retrieve a page of Access Policies.
   *
   * @returns Page of Access Policies
   *
   * @throws {@link AccessPolicyDeprecated.GetAccessPoliciesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPolicies(
    request: AccessPolicyDeprecated.GetAccessPoliciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PolicyListDto, AccessPolicyDeprecated.GetAccessPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/access-policies"),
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
        success: { kind: "json", schema: policyListDtoInternalSchema },
        errorFactory: AccessPolicyDeprecated.GetAccessPoliciesError,
      },
      options,
    );
  }

  /**
   * Get the identified Access Policy
   *
   * @remarks
   * Get the Access Policy identified by its ID.
   *
   * @returns Access Policy
   *
   * @throws {@link AccessPolicyDeprecated.GetAccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPolicy(
    request: AccessPolicyDeprecated.GetAccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/access-policies/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: policyExternalDtoInternalSchema },
        errorFactory: AccessPolicyDeprecated.GetAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Get the identified Access Policy
   *
   * @remarks
   * Get the Access Policy identified by a Client and Server Workload.
   *
   * @returns Access Policy
   *
   * @throws {@link AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPolicyByWorkloads(
    request: AccessPolicyDeprecated.GetAccessPolicyByWorkloadsRequest,
    options?: RequestOptions,
  ): ApiPromise<PolicyExternalDto, AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/access-policies/getByWorkloadIds/{clientWorkloadId}/{serverWorkloadId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "clientWorkloadId", value: request.clientWorkloadId, schema: s.string() },
          { name: "serverWorkloadId", value: request.serverWorkloadId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: policyExternalDtoInternalSchema },
        errorFactory: AccessPolicyDeprecated.GetAccessPolicyByWorkloadsError,
      },
      options,
    );
  }

  /**
   * Patch an Access Policy
   *
   * @remarks
   * Patch an Access Policy.
   *
   * @returns Patched Access Policy
   *
   * @throws {@link AccessPolicyDeprecated.PatchAccessPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAccessPolicy(
    request: AccessPolicyDeprecated.PatchAccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<PolicyDto, AccessPolicyDeprecated.PatchAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/access-policies/{id}"),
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
          schema: s.optional(s.lazy(() => policyPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: policyDtoInternalSchema },
        errorFactory: AccessPolicyDeprecated.PatchAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Create an Access Policy
   *
   * @remarks
   * Create an Access Policy.
   *
   * @returns Created Access Policy
   *
   * @throws {@link AccessPolicyDeprecated.PostAccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAccessPolicy(
    request: AccessPolicyDeprecated.PostAccessPolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PolicyDto, AccessPolicyDeprecated.PostAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/access-policies"),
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
          schema: s.optional(s.lazy(() => policyDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: policyDtoInternalSchema },
        errorFactory: AccessPolicyDeprecated.PostAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Add a note to an Access Policy
   *
   * @remarks
   * Add a note to an Access Policy.
   *
   * @returns Note added to an Access Policy
   *
   * @throws {@link AccessPolicyDeprecated.PostAccessPolicyNoteError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAccessPolicyNote(
    request: AccessPolicyDeprecated.PostAccessPolicyNoteRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicyDeprecated.PostAccessPolicyNoteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/access-policies/{id}/notes"),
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
          schema: s.optional(s.lazy(() => policyNoteDtoInternalSchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicyDeprecated.PostAccessPolicyNoteError,
      },
      options,
    );
  }

  /**
   * Update an Access Policy
   *
   * @remarks
   * Update an Access Policy.
   *
   * @returns Updated Access Policy
   *
   * @throws {@link AccessPolicyDeprecated.PutAccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccessPolicy(
    request: AccessPolicyDeprecated.PutAccessPolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PolicyDto, AccessPolicyDeprecated.PutAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/access-policies"),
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
          schema: s.optional(s.lazy(() => policyDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: policyDtoInternalSchema },
        errorFactory: AccessPolicyDeprecated.PutAccessPolicyError,
      },
      options,
    );
  }
}

export namespace AccessPolicyDeprecated {
  export type DeleteAccessPolicyRequest = {
    /** ID of Access Policy */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPoliciesRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    /** Filter returned access policies using either a string or a key:value combination */
    filter?: string;
    order?: string;
    groupBy?: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPolicyRequest = {
    /** ID of Access Policy */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPolicyByWorkloadsRequest = {
    /** ID of Client Workload */
    clientWorkloadId: string;
    /** ID of Server Workload */
    serverWorkloadId: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessPolicyByWorkloadsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPolicyByWorkloadsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchAccessPolicyRequest = {
    /** ID of Access Policy */
    id: string;
    xAembitResourceSet?: string;
    /** PolicyPatchDTO */
    body?: PolicyPatchDto;
  };

  export class PatchAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAccessPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAccessPolicyRequest = {
    xAembitResourceSet?: string;
    /** PolicyDTO */
    body?: PolicyDto;
  };

  export class PostAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAccessPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAccessPolicyNoteRequest = {
    /** ID of Access Policy */
    id: string;
    xAembitResourceSet?: string;
    /** PolicyNoteDTO */
    body?: PolicyNoteDto;
  };

  export class PostAccessPolicyNoteError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAccessPolicyNoteError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutAccessPolicyRequest = {
    xAembitResourceSet?: string;
    /** PolicyDTO */
    body?: PolicyDto;
  };

  export class PutAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccessPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
