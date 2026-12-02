import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { createPolicyDtoInternalSchema, type CreatePolicyDto } from "../models/create-policy-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import {
  getPolicyDtoListDtoInternalSchema,
  type GetPolicyDtoListDto,
} from "../models/get-policy-dto-list-dto.js";
import { getPolicyDtoInternalSchema, type GetPolicyDto } from "../models/get-policy-dto.js";
import { patchPolicyV2DtoInternalSchema, type PatchPolicyV2Dto } from "../models/patch-policy-v2-dto.js";
import {
  policyNoteDtoListDtoInternalSchema,
  type PolicyNoteDtoListDto,
} from "../models/policy-note-dto-list-dto.js";
import { policyNoteDtoInternalSchema, type PolicyNoteDto } from "../models/policy-note-dto.js";
import type { Servers } from "../servers.js";

export class AccessPolicyV2 {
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
   * @throws {@link AccessPolicyV2.DeleteAccessPolicyV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessPolicyV2(
    request: AccessPolicyV2.DeleteAccessPolicyV2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicyV2.DeleteAccessPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v2/access-policies/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicyV2.DeleteAccessPolicyV2Error,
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
   * @throws {@link AccessPolicyV2.GetAccessPoliciesV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPoliciesV2(
    request: AccessPolicyV2.GetAccessPoliciesV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<GetPolicyDtoListDto, AccessPolicyV2.GetAccessPoliciesV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/access-policies"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.defaulted(s.string(), "ModifiedAt desc") },
          { name: "group-by", value: request.groupBy, schema: s.optional(s.string()) },
          { name: "query", value: request.query, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyDtoListDtoInternalSchema },
        errorFactory: AccessPolicyV2.GetAccessPoliciesV2Error,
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
   * @throws {@link AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPolicyByWorkloadsV2(
    request: AccessPolicyV2.GetAccessPolicyByWorkloadsV2Request,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyDto, AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v2/access-policies/getByWorkloadIds/{clientWorkloadId}/{serverWorkloadId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "clientWorkloadId", value: request.clientWorkloadId, schema: s.string() },
          { name: "serverWorkloadId", value: request.serverWorkloadId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyDtoInternalSchema },
        errorFactory: AccessPolicyV2.GetAccessPolicyByWorkloadsV2Error,
      },
      options,
    );
  }

  /**
   * Gets a credential mappings of Access Policy
   *
   * @remarks
   * Retrieves credential mappings of Access Policy.
   *
   * @returns Page of Credential Mappings
   *
   * @throws {@link AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPolicyCredentialMappingsV2(
    request: AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Request,
    options?: RequestOptions,
  ): ApiPromise<PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/access-policies/{id}/credential-mappings"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: policyNoteDtoListDtoInternalSchema },
        errorFactory: AccessPolicyV2.GetAccessPolicyCredentialMappingsV2Error,
      },
      options,
    );
  }

  /**
   * Gets notes for an Access Policy
   *
   * @remarks
   * Retrieves note information for an Access Policy.
   *
   * @returns Page of Access Policy Notes
   *
   * @throws {@link AccessPolicyV2.GetAccessPolicyNotesV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPolicyNotesV2(
    request: AccessPolicyV2.GetAccessPolicyNotesV2Request,
    options?: RequestOptions,
  ): ApiPromise<PolicyNoteDtoListDto, AccessPolicyV2.GetAccessPolicyNotesV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/access-policies/{id}/notes"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: policyNoteDtoListDtoInternalSchema },
        errorFactory: AccessPolicyV2.GetAccessPolicyNotesV2Error,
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
   * @throws {@link AccessPolicyV2.GetAccessPolicyV2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessPolicyV2(
    request: AccessPolicyV2.GetAccessPolicyV2Request,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyDto, AccessPolicyV2.GetAccessPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/access-policies/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyDtoInternalSchema },
        errorFactory: AccessPolicyV2.GetAccessPolicyV2Error,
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
   * @throws {@link AccessPolicyV2.PatchAccessPolicyV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAccessPolicyV2(
    request: AccessPolicyV2.PatchAccessPolicyV2Request,
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyDto, AccessPolicyV2.PatchAccessPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v2/access-policies/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => patchPolicyV2DtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPolicyDtoInternalSchema },
        errorFactory: AccessPolicyV2.PatchAccessPolicyV2Error,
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
   * @throws {@link AccessPolicyV2.PostAccessPolicyNoteV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAccessPolicyNoteV2(
    request: AccessPolicyV2.PostAccessPolicyNoteV2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicyV2.PostAccessPolicyNoteV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v2/access-policies/{id}/notes"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyNoteDtoInternalSchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicyV2.PostAccessPolicyNoteV2Error,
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
   * @throws {@link AccessPolicyV2.PostAccessPolicyV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAccessPolicyV2(
    request: AccessPolicyV2.PostAccessPolicyV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyDto, AccessPolicyV2.PostAccessPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v2/access-policies"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createPolicyDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPolicyDtoInternalSchema },
        errorFactory: AccessPolicyV2.PostAccessPolicyV2Error,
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
   * @throws {@link AccessPolicyV2.PutAccessPolicyV2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccessPolicyV2(
    request: AccessPolicyV2.PutAccessPolicyV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyDto, AccessPolicyV2.PutAccessPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v2/access-policies"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createPolicyDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPolicyDtoInternalSchema },
        errorFactory: AccessPolicyV2.PutAccessPolicyV2Error,
      },
      options,
    );
  }
}

export namespace AccessPolicyV2 {
  export type DeleteAccessPolicyV2Request = {
    /** ID of Access Policy */
    id: string;
  };

  export class DeleteAccessPolicyV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessPolicyV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPoliciesV2Request = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    /** Filter returned access policies using either a string or a key:value combination */
    filter?: string;
    /** @default "ModifiedAt desc" */
    order?: string;
    groupBy?: string;
    query?: string;
  };

  export class GetAccessPoliciesV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPoliciesV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPolicyByWorkloadsV2Request = {
    /** ID of Client Workload */
    clientWorkloadId: string;
    /** ID of Server Workload */
    serverWorkloadId: string;
  };

  export class GetAccessPolicyByWorkloadsV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPolicyByWorkloadsV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPolicyCredentialMappingsV2Request = {
    /** ID of Access Policy */
    id: string;
  };

  export class GetAccessPolicyCredentialMappingsV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPolicyCredentialMappingsV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPolicyNotesV2Request = {
    /** ID of Access Policy */
    id: string;
  };

  export class GetAccessPolicyNotesV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPolicyNotesV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessPolicyV2Request = {
    /** ID of Access Policy */
    id: string;
  };

  export class GetAccessPolicyV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPolicyV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchAccessPolicyV2Request = {
    /** ID of Access Policy */
    id: string;
    /** PatchPolicyV2DTO */
    body?: PatchPolicyV2Dto;
  };

  export class PatchAccessPolicyV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAccessPolicyV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAccessPolicyNoteV2Request = {
    /** ID of Access Policy */
    id: string;
    /** PolicyNoteDTO */
    body?: PolicyNoteDto;
  };

  export class PostAccessPolicyNoteV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAccessPolicyNoteV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAccessPolicyV2Request = {
    /** CreatePolicyDTO */
    body?: CreatePolicyDto;
  };

  export class PostAccessPolicyV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAccessPolicyV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutAccessPolicyV2Request = {
    /** CreatePolicyDTO */
    body?: CreatePolicyDto;
  };

  export class PutAccessPolicyV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccessPolicyV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
