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
  ssoIdentityProviderDtoListDtoInternalSchema,
  type SsoIdentityProviderDtoListDto,
} from "../models/sso-identity-provider-dto-list-dto.js";
import {
  ssoIdentityProviderPatchDtoInternalSchema,
  type SsoIdentityProviderPatchDto,
} from "../models/sso-identity-provider-patch-dto.js";
import {
  apiV1SsoIdpsRequestInternalSchema,
  type ApiV1SsoIdpsRequest,
} from "../models/unions/api-v1-sso-idps-request.js";
import {
  apiV1SsoIdpsResponseInternalSchema,
  type ApiV1SsoIdpsResponse,
} from "../models/unions/api-v1-sso-idps-response.js";
import type { Servers } from "../servers.js";

export class SsoIdentityProvider {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a SSO Identity Provider
   *
   * @remarks
   * Delete a SSO Identity Provider identified by its ID.
   *
   * @returns Successfully deleted SSO Identity Provider
   *
   * @throws {@link SsoIdentityProvider.DeleteIdentityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIdentityProvider(
    request: SsoIdentityProvider.DeleteIdentityProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SsoIdentityProvider.DeleteIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/sso-idps/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SsoIdentityProvider.DeleteIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Get a SSO Identity Provider
   *
   * @remarks
   * Get a SSO Identity Provider identified by its ID.
   *
   * @returns SSO Identity Provider
   *
   * @throws {@link SsoIdentityProvider.GetIdentityProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIdentityProvider(
    request: SsoIdentityProvider.GetIdentityProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.GetIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sso-idps/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1SsoIdpsResponseInternalSchema },
        errorFactory: SsoIdentityProvider.GetIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Verify the SSO Identity Provider
   *
   * @remarks
   * Verify the SSO Identity Provider has all necessary configuration data.
   *
   * @returns SSO Identity Provider verification
   *
   * @throws {@link SsoIdentityProvider.GetIdentityProviderVerificationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIdentityProviderVerification(
    request: SsoIdentityProvider.GetIdentityProviderVerificationRequest,
    options?: RequestOptions,
  ): ApiPromise<GenericResponseDto, SsoIdentityProvider.GetIdentityProviderVerificationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sso-idps/{id}/verification"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: genericResponseDtoSchema },
        errorFactory: SsoIdentityProvider.GetIdentityProviderVerificationError,
      },
      options,
    );
  }

  /**
   * Get a page of SSO Identity Providers
   *
   * @remarks
   * Get a page of SSO Identity Providers.
   *
   * @returns Page of SSO Identity Providers
   *
   * @throws {@link SsoIdentityProvider.GetIdentityProvidersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIdentityProviders(
    request: SsoIdentityProvider.GetIdentityProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SsoIdentityProviderDtoListDto, SsoIdentityProvider.GetIdentityProvidersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sso-idps"),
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
        success: { kind: "json", schema: ssoIdentityProviderDtoListDtoInternalSchema },
        errorFactory: SsoIdentityProvider.GetIdentityProvidersError,
      },
      options,
    );
  }

  /**
   * Patch a SSO Identity Provider
   *
   * @remarks
   * Patch a SSO Identity Provider identified by its ID.
   *
   * @returns Patched SSO Identity Provider
   *
   * @throws {@link SsoIdentityProvider.PatchIdentityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchIdentityProvider(
    request: SsoIdentityProvider.PatchIdentityProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.PatchIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/sso-idps/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ssoIdentityProviderPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1SsoIdpsResponseInternalSchema },
        errorFactory: SsoIdentityProvider.PatchIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Create a SSO Identity Provider
   *
   * @remarks
   * Create a SSO Identity Provider.
   *
   * @returns Created SSO Identity Provider
   *
   * @throws {@link SsoIdentityProvider.PostIdentityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postIdentityProvider(
    request: SsoIdentityProvider.PostIdentityProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.PostIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/sso-idps"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1SsoIdpsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1SsoIdpsResponseInternalSchema },
        errorFactory: SsoIdentityProvider.PostIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Update a SSO Identity Provider
   *
   * @remarks
   * Update a SSO Identity Provider.
   *
   * @returns Updated SSO Identity Provider
   *
   * @throws {@link SsoIdentityProvider.PutIdentityProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putIdentityProvider(
    request: SsoIdentityProvider.PutIdentityProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1SsoIdpsResponse, SsoIdentityProvider.PutIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/sso-idps"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1SsoIdpsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1SsoIdpsResponseInternalSchema },
        errorFactory: SsoIdentityProvider.PutIdentityProviderError,
      },
      options,
    );
  }
}

export namespace SsoIdentityProvider {
  export type DeleteIdentityProviderRequest = {
    /** ID of SSO Identity Provider */
    id: string;
  };

  export class DeleteIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetIdentityProviderRequest = {
    /** ID of SSO Identity Provider */
    id: string;
  };

  export class GetIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetIdentityProviderVerificationRequest = {
    /** ID of SSO Identity Provider */
    id: string;
  };

  export class GetIdentityProviderVerificationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdentityProviderVerificationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetIdentityProvidersRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetIdentityProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdentityProvidersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchIdentityProviderRequest = {
    /** ID of SSO Identity Provider */
    id: string;
    /** SSOIdentityProviderPatchDTO */
    body?: SsoIdentityProviderPatchDto;
  };

  export class PatchIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostIdentityProviderRequest = {
    /** SSOIdentityProviderDTO */
    body?: ApiV1SsoIdpsRequest;
  };

  export class PostIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutIdentityProviderRequest = {
    /** SSOIdentityProviderDTO */
    body?: ApiV1SsoIdpsRequest;
  };

  export class PutIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
