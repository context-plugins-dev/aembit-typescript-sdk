import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { roleDtoInternalSchema, type RoleDto } from "../models/role-dto.js";
import { roleListDtoInternalSchema, type RoleListDto } from "../models/role-list-dto.js";
import { rolePatchDtoInternalSchema, type RolePatchDto } from "../models/role-patch-dto.js";
import type { Servers } from "../servers.js";

export class Role {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Role
   *
   * @remarks
   * Delete a Role identified by its ID.
   *
   * @returns Successfully deleted Role
   *
   * @throws {@link Role.DeleteRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRole(
    request: Role.DeleteRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Role.DeleteRoleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/roles/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Role.DeleteRoleError,
      },
      options,
    );
  }

  /**
   * Get a Role
   *
   * @remarks
   * Get a Role identified by its ID.
   *
   * @returns Role
   *
   * @throws {@link Role.GetRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRole(request: Role.GetRoleRequest, options?: RequestOptions): ApiPromise<RoleDto, Role.GetRoleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/roles/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: roleDtoInternalSchema },
        errorFactory: Role.GetRoleError,
      },
      options,
    );
  }

  /**
   * Get a page of Roles
   *
   * @remarks
   * Get a page of Roles.
   *
   * @returns Page of Roles
   *
   * @throws {@link Role.GetRolesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoles(
    request: Role.GetRolesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RoleListDto, Role.GetRolesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/roles"),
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
        success: { kind: "json", schema: roleListDtoInternalSchema },
        errorFactory: Role.GetRolesError,
      },
      options,
    );
  }

  /**
   * Patch a Role
   *
   * @remarks
   * Patch a Role identified by its ID.
   *
   * @returns Patch Role
   *
   * @throws {@link Role.PatchRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchRole(
    request: Role.PatchRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Role.PatchRoleError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/roles/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => rolePatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Role.PatchRoleError,
      },
      options,
    );
  }

  /**
   * Create a new Role
   *
   * @remarks
   * Create a new Role.
   *
   * @returns Created Role
   *
   * @throws {@link Role.PostRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postRole(
    request: Role.PostRoleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RoleDto, Role.PostRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/roles"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => roleDtoInternalSchema)) },
      },
      {
        success: { kind: "json", schema: roleDtoInternalSchema },
        errorFactory: Role.PostRoleError,
      },
      options,
    );
  }

  /**
   * Update a Role
   *
   * @remarks
   * Update a Role.
   *
   * @returns Updated Role
   *
   * @throws {@link Role.PutRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRole(
    request: Role.PutRoleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RoleDto, Role.PutRoleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/roles"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => roleDtoInternalSchema)) },
      },
      {
        success: { kind: "json", schema: roleDtoInternalSchema },
        errorFactory: Role.PutRoleError,
      },
      options,
    );
  }
}

export namespace Role {
  export type DeleteRoleRequest = {
    /** ID of Role */
    id: string;
  };

  export class DeleteRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetRoleRequest = {
    /** ID of Role */
    id: string;
  };

  export class GetRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetRolesRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetRolesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRolesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchRoleRequest = {
    /** ID of Role */
    id: string;
    /** RolePatchDTO */
    body?: RolePatchDto;
  };

  export class PatchRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostRoleRequest = {
    /** RoleDTO */
    body?: RoleDto;
  };

  export class PostRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutRoleRequest = {
    /** RoleDTO */
    body?: RoleDto;
  };

  export class PutRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
