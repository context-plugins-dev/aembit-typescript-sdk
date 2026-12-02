import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  credentialProviderPatchDtoInternalSchema,
  type CredentialProviderPatchDto,
} from "../models/credential-provider-patch-dto.js";
import {
  credentialProviderV2DtoCredentialProviderListDtoInternalSchema,
  type CredentialProviderV2DtoCredentialProviderListDto,
} from "../models/credential-provider-v2-dto-credential-provider-list-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import {
  apiV2CredentialProvidersRequestInternalSchema,
  type ApiV2CredentialProvidersRequest,
} from "../models/unions/api-v2-credential-providers-request.js";
import {
  apiV2CredentialProvidersResponseInternalSchema,
  type ApiV2CredentialProvidersResponse,
} from "../models/unions/api-v2-credential-providers-response.js";
import type { Servers } from "../servers.js";

export class CredentialProviderV2 {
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
   * @throws {@link CredentialProviderV2.DeleteCredentialProvider2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCredentialProvider2(
    request: CredentialProviderV2.DeleteCredentialProvider2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, CredentialProviderV2.DeleteCredentialProvider2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v2/credential-providers/{id}"),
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
        errorFactory: CredentialProviderV2.DeleteCredentialProvider2Error,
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
   * @throws {@link CredentialProviderV2.GetCredentialProviderAuthorizationV2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviderAuthorizationV2(
    request: CredentialProviderV2.GetCredentialProviderAuthorizationV2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, CredentialProviderV2.GetCredentialProviderAuthorizationV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/credential-providers/{id}/authorize"),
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
        errorFactory: CredentialProviderV2.GetCredentialProviderAuthorizationV2Error,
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
   * @throws {@link CredentialProviderV2.GetCredentialProviderVerificationV2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviderVerificationV2(
    request: CredentialProviderV2.GetCredentialProviderVerificationV2Request,
    options?: RequestOptions,
  ): ApiPromise<GenericResponseDto, CredentialProviderV2.GetCredentialProviderVerificationV2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/credential-providers/{id}/verification"),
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
        errorFactory: CredentialProviderV2.GetCredentialProviderVerificationV2Error,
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
   * @throws {@link CredentialProviderV2.GetCredentialProvider2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProvider2(
    request: CredentialProviderV2.GetCredentialProvider2Request,
    options?: RequestOptions,
  ): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.GetCredentialProvider2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/credential-providers/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV2CredentialProvidersResponseInternalSchema },
        errorFactory: CredentialProviderV2.GetCredentialProvider2Error,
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
   * @throws {@link CredentialProviderV2.GetCredentialProvidersV2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProvidersV2(
    request: CredentialProviderV2.GetCredentialProvidersV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    CredentialProviderV2DtoCredentialProviderListDto,
    CredentialProviderV2.GetCredentialProvidersV2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/credential-providers"),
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
        success: { kind: "json", schema: credentialProviderV2DtoCredentialProviderListDtoInternalSchema },
        errorFactory: CredentialProviderV2.GetCredentialProvidersV2Error,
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
   * @throws {@link CredentialProviderV2.PatchCredentialProviderV2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchCredentialProviderV2(
    request: CredentialProviderV2.PatchCredentialProviderV2Request,
    options?: RequestOptions,
  ): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.PatchCredentialProviderV2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v2/credential-providers/{id}"),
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
        success: { kind: "json", schema: apiV2CredentialProvidersResponseInternalSchema },
        errorFactory: CredentialProviderV2.PatchCredentialProviderV2Error,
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
   * @throws {@link CredentialProviderV2.PostCredentialProvider2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postCredentialProvider2(
    request: CredentialProviderV2.PostCredentialProvider2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.PostCredentialProvider2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v2/credential-providers"),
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
          schema: s.optional(s.lazy(() => apiV2CredentialProvidersRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV2CredentialProvidersResponseInternalSchema },
        errorFactory: CredentialProviderV2.PostCredentialProvider2Error,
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
   * @throws {@link CredentialProviderV2.PutCredentialProvider2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCredentialProvider2(
    request: CredentialProviderV2.PutCredentialProvider2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV2CredentialProvidersResponse, CredentialProviderV2.PutCredentialProvider2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v2/credential-providers"),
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
          schema: s.optional(s.lazy(() => apiV2CredentialProvidersRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV2CredentialProvidersResponseInternalSchema },
        errorFactory: CredentialProviderV2.PutCredentialProvider2Error,
      },
      options,
    );
  }
}

export namespace CredentialProviderV2 {
  export type DeleteCredentialProvider2Request = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteCredentialProvider2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCredentialProvider2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderAuthorizationV2Request = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProviderAuthorizationV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error302", undefined>
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderAuthorizationV2Error> = [
      { on: 302, kind: "error302", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderVerificationV2Request = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProviderVerificationV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderVerificationV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProvider2Request = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProvider2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProvider2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProvidersV2Request = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    xAembitResourceSet?: string;
  };

  export class GetCredentialProvidersV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProvidersV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchCredentialProviderV2Request = {
    /** ID of Credential Provider */
    id: string;
    xAembitResourceSet?: string;
    /** CredentialProviderPatchDTO */
    body?: CredentialProviderPatchDto;
  };

  export class PatchCredentialProviderV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchCredentialProviderV2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostCredentialProvider2Request = {
    xAembitResourceSet?: string;
    /** CredentialProviderV2DTO */
    body?: ApiV2CredentialProvidersRequest;
  };

  export class PostCredentialProvider2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostCredentialProvider2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutCredentialProvider2Request = {
    xAembitResourceSet?: string;
    /** CredentialProviderV2DTO */
    body?: ApiV2CredentialProvidersRequest;
  };

  export class PutCredentialProvider2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutCredentialProvider2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
