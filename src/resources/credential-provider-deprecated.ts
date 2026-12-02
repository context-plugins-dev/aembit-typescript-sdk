import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  credentialProviderDtoInternalSchema,
  type CredentialProviderDto,
} from "../models/credential-provider-dto.js";
import {
  credentialProviderPatchDtoInternalSchema,
  type CredentialProviderPatchDto,
} from "../models/credential-provider-patch-dto.js";
import {
  credentialProviderUidtoCredentialProviderListDtoInternalSchema,
  type CredentialProviderUidtoCredentialProviderListDto,
} from "../models/credential-provider-uidto-credential-provider-list-dto.js";
import {
  credentialProviderUidtoInternalSchema,
  type CredentialProviderUidto,
} from "../models/credential-provider-uidto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class CredentialProviderDeprecated {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Credential Provider
   *
   * @remarks
   * Delete a Credential Provider identified by its ID.
   *
   * @returns Deleted Credential Provider
   *
   * @throws {@link CredentialProviderDeprecated.DeleteCredentialProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCredentialProvider(
    request: CredentialProviderDeprecated.DeleteCredentialProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CredentialProviderDeprecated.DeleteCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/credential-providers/{id}"),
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
        errorFactory: CredentialProviderDeprecated.DeleteCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Get a Credential Provider
   *
   * @remarks
   * Get a Credential Provider identified by its ID.
   *
   * @returns Credential Provider
   *
   * @throws {@link CredentialProviderDeprecated.GetCredentialProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProvider(
    request: CredentialProviderDeprecated.GetCredentialProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.GetCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/credential-providers/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: credentialProviderUidtoInternalSchema },
        errorFactory: CredentialProviderDeprecated.GetCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Get a Credential Provider Authorization URL
   *
   * @remarks
   * Get a Credential Provider Authorization URL identified by the Credential Provider ID.
   *
   * @throws {@link CredentialProviderDeprecated.GetCredentialProviderAuthorizationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviderAuthorization(
    request: CredentialProviderDeprecated.GetCredentialProviderAuthorizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CredentialProviderDeprecated.GetCredentialProviderAuthorizationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/credential-providers/{id}/authorize"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CredentialProviderDeprecated.GetCredentialProviderAuthorizationError,
      },
      options,
    );
  }

  /**
   * Verify the Credential Provider
   *
   * @remarks
   * Verify the Credential Provider will successfully return a credential.
   *
   * @returns Details on the verification of a Credential Provider
   *
   * @throws {@link CredentialProviderDeprecated.GetCredentialProviderVerificationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviderVerification(
    request: CredentialProviderDeprecated.GetCredentialProviderVerificationRequest,
    options?: RequestOptions,
  ): ApiPromise<GenericResponseDto, CredentialProviderDeprecated.GetCredentialProviderVerificationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/credential-providers/{id}/verification"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: genericResponseDtoSchema },
        errorFactory: CredentialProviderDeprecated.GetCredentialProviderVerificationError,
      },
      options,
    );
  }

  /**
   * Get a page of Credential Providers
   *
   * @remarks
   * Get a page of Credential Providers.
   *
   * @returns Page of Credential Providers
   *
   * @throws {@link CredentialProviderDeprecated.GetCredentialProvidersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviders(
    request: CredentialProviderDeprecated.GetCredentialProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CredentialProviderUidtoCredentialProviderListDto,
    CredentialProviderDeprecated.GetCredentialProvidersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/credential-providers"),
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
        success: { kind: "json", schema: credentialProviderUidtoCredentialProviderListDtoInternalSchema },
        errorFactory: CredentialProviderDeprecated.GetCredentialProvidersError,
      },
      options,
    );
  }

  /**
   * Patch a Credential Provider
   *
   * @remarks
   * Patch a Credential Provider.
   *
   * @returns Patched Credential Provider
   *
   * @throws {@link CredentialProviderDeprecated.PatchCredentialProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchCredentialProvider(
    request: CredentialProviderDeprecated.PatchCredentialProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.PatchCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/credential-providers/{id}"),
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
          schema: s.optional(s.lazy(() => credentialProviderPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: credentialProviderUidtoInternalSchema },
        errorFactory: CredentialProviderDeprecated.PatchCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Create a Credential Provider
   *
   * @remarks
   * Create a Credential Provider.
   *
   * @returns Created Credential Provider
   *
   * @throws {@link CredentialProviderDeprecated.PostCredentialProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postCredentialProvider(
    request: CredentialProviderDeprecated.PostCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.PostCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/credential-providers"),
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
          schema: s.optional(s.lazy(() => credentialProviderDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: credentialProviderUidtoInternalSchema },
        errorFactory: CredentialProviderDeprecated.PostCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Update a Credential Provider
   *
   * @remarks
   * Update a Credential Provider.
   *
   * @returns Updated Credential Provider
   *
   * @throws {@link CredentialProviderDeprecated.PutCredentialProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCredentialProvider(
    request: CredentialProviderDeprecated.PutCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CredentialProviderUidto, CredentialProviderDeprecated.PutCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/credential-providers"),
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
          schema: s.optional(s.lazy(() => credentialProviderDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: credentialProviderUidtoInternalSchema },
        errorFactory: CredentialProviderDeprecated.PutCredentialProviderError,
      },
      options,
    );
  }
}

export namespace CredentialProviderDeprecated {
  export type DeleteCredentialProviderRequest = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCredentialProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderRequest = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderAuthorizationRequest = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProviderAuthorizationError extends ApiError {
    declare readonly payload:
      | Declared<"error302", undefined>
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderAuthorizationError> = [
      { on: 302, kind: "error302", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderVerificationRequest = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProviderVerificationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderVerificationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProvidersRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProvidersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchCredentialProviderRequest = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
    /** CredentialProviderPatchDTO */
    body?: CredentialProviderPatchDto;
  };

  export class PatchCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchCredentialProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostCredentialProviderRequest = {
    xAembitResourceSet?: string;
    /** CredentialProviderDTO */
    body?: CredentialProviderDto;
  };

  export class PostCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostCredentialProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutCredentialProviderRequest = {
    xAembitResourceSet?: string;
    /** CredentialProviderDTO */
    body?: CredentialProviderDto;
  };

  export class PutCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutCredentialProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
