import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { userDtoInternalSchema, type UserDto } from "../models/user-dto.js";
import { userListDtoInternalSchema, type UserListDto } from "../models/user-list-dto.js";
import { userPatchDtoSchema, type UserPatchDto } from "../models/user-patch-dto.js";
import type { Servers } from "../servers.js";

export class User {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a User
   *
   * @remarks
   * Delete a User identified by its ID.
   *
   * @returns Successfully deleted User
   *
   * @throws {@link User.DeleteUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUser(
    request: User.DeleteUserRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, User.DeleteUserError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/users/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: User.DeleteUserError,
      },
      options,
    );
  }

  /**
   * Get a User
   *
   * @remarks
   * Get a User identified by its ID.
   *
   * @returns User
   *
   * @throws {@link User.GetUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUser(request: User.GetUserRequest, options?: RequestOptions): ApiPromise<UserDto, User.GetUserError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/users/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: userDtoInternalSchema },
        errorFactory: User.GetUserError,
      },
      options,
    );
  }

  /**
   * Get a page of Users
   *
   * @remarks
   * Get a page of Users.
   *
   * @returns Page of Users
   *
   * @throws {@link User.GetUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsers(
    request: User.GetUsersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UserListDto, User.GetUsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/users"),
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
        success: { kind: "json", schema: userListDtoInternalSchema },
        errorFactory: User.GetUsersError,
      },
      options,
    );
  }

  /**
   * Patch a User
   *
   * @remarks
   * Patch a User identified by its ID.
   *
   * @returns Patched User
   *
   * @throws {@link User.PatchUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchUser(
    request: User.PatchUserRequest,
    options?: RequestOptions,
  ): ApiPromise<UserDto, User.PatchUserError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/users/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => userPatchDtoSchema)) },
      },
      {
        success: { kind: "json", schema: userDtoInternalSchema },
        errorFactory: User.PatchUserError,
      },
      options,
    );
  }

  /**
   * Create a User
   *
   * @remarks
   * Create a User.
   *
   * @returns Created User
   *
   * @throws {@link User.PostUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postUser(
    request: User.PostUserRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UserDto, User.PostUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/users"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => userDtoInternalSchema)) },
      },
      {
        success: { kind: "json", schema: userDtoInternalSchema },
        errorFactory: User.PostUserError,
      },
      options,
    );
  }

  /**
   * Unlock a User
   *
   * @remarks
   * Unlock a User identified by its ID.
   *
   * @returns Successfully unlocked User
   *
   * @throws {@link User.PostUserUnlockError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postUserUnlock(
    request: User.PostUserUnlockRequest,
    options?: RequestOptions,
  ): ApiPromise<GenericResponseDto, User.PostUserUnlockError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/users/{id}/unlock"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: genericResponseDtoSchema },
        errorFactory: User.PostUserUnlockError,
      },
      options,
    );
  }

  /**
   * Update a User
   *
   * @remarks
   * Update a User.
   *
   * @returns User
   *
   * @throws {@link User.PutUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putUser(request: User.PutUserRequest, options?: RequestOptions): ApiPromise<UserDto, User.PutUserError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/users/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => userDtoInternalSchema)) },
      },
      {
        success: { kind: "json", schema: userDtoInternalSchema },
        errorFactory: User.PutUserError,
      },
      options,
    );
  }
}

export namespace User {
  export type DeleteUserRequest = {
    /** ID of User */
    id: string;
  };

  export class DeleteUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetUserRequest = {
    /** ID of User */
    id: string;
  };

  export class GetUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetUsersRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetUsersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchUserRequest = {
    /** ID of User */
    id: string;
    /** UserPatchDTO */
    body?: UserPatchDto;
  };

  export class PatchUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostUserRequest = {
    /** UserDTO */
    body?: UserDto;
  };

  export class PostUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostUserUnlockRequest = {
    /** ID of User */
    id: string;
  };

  export class PostUserUnlockError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostUserUnlockError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutUserRequest = {
    id: string;
    /** UserDTO */
    body?: UserDto;
  };

  export class PutUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
