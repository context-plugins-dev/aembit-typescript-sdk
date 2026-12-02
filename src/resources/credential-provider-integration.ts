import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  credentialProviderIntegrationPatchDtoInternalSchema,
  type CredentialProviderIntegrationPatchDto,
} from "../models/credential-provider-integration-patch-dto.js";
import {
  credentialProviderIntegrationTypeSchema,
  type CredentialProviderIntegrationType,
} from "../models/credential-provider-integration-type.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import {
  guidStringKeyValuePairDtoSchema,
  type GuidStringKeyValuePairDto,
} from "../models/guid-string-key-value-pair-dto.js";
import {
  listCredentialProviderIntegrationDtoListDtoInternalSchema,
  type ListCredentialProviderIntegrationDtoListDto,
} from "../models/list-credential-provider-integration-dto-list-dto.js";
import {
  apiV1CredentialIntegrationsRequestInternalSchema,
  type ApiV1CredentialIntegrationsRequest,
} from "../models/unions/api-v1-credential-integrations-request.js";
import {
  apiV1CredentialIntegrationsResponseInternalSchema,
  type ApiV1CredentialIntegrationsResponse,
} from "../models/unions/api-v1-credential-integrations-response.js";
import type { Servers } from "../servers.js";

export class CredentialProviderIntegration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete a Credential Provider Integration
   *
   * @remarks
   * Delete a Credential Provider Integration identified by its ID.
   *
   * @returns Successfully deleted Credential Provider Integration
   *
   * @throws {@link CredentialProviderIntegration.DeleteCredentialProviderIntegrationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCredentialProviderIntegration(
    request: CredentialProviderIntegration.DeleteCredentialProviderIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CredentialProviderIntegration.DeleteCredentialProviderIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/credential-integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CredentialProviderIntegration.DeleteCredentialProviderIntegrationError,
      },
      options,
    );
  }

  /**
   * Get a Credential Provider Integration
   *
   * @remarks
   * Get a Credential Provider Integration identified by its ID.
   *
   * @returns Credential Provider Integration
   *
   * @throws {@link CredentialProviderIntegration.GetCredentialProviderIntegrationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviderIntegration(
    request: CredentialProviderIntegration.GetCredentialProviderIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1CredentialIntegrationsResponse,
    CredentialProviderIntegration.GetCredentialProviderIntegrationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/credential-integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1CredentialIntegrationsResponseInternalSchema },
        errorFactory: CredentialProviderIntegration.GetCredentialProviderIntegrationError,
      },
      options,
    );
  }

  /**
   * Get a list of Credential Provider Integrations by type
   *
   * @remarks
   * Get a list of Credential Provider Integrations by type. The most common usage is to populate a
   * dropdown or selection list in the UI.
   *
   * @returns List of Credential Provider Integrations
   *
   * @throws {@link CredentialProviderIntegration.GetCredentialProviderIntegrationListError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviderIntegrationList(
    request: CredentialProviderIntegration.GetCredentialProviderIntegrationListRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GuidStringKeyValuePairDto[],
    CredentialProviderIntegration.GetCredentialProviderIntegrationListError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/credential-integrations/list/{type}"),
        auth: noneAuth,
        pathParams: [{ name: "type", value: request.type, schema: credentialProviderIntegrationTypeSchema }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => guidStringKeyValuePairDtoSchema)) },
        errorFactory: CredentialProviderIntegration.GetCredentialProviderIntegrationListError,
      },
      options,
    );
  }

  /**
   * Get a page of Credential Provider Integrations
   *
   * @remarks
   * Get a page of Credential Provider Integrations.
   *
   * @returns Page of Credential Provider Integrations
   *
   * @throws {@link CredentialProviderIntegration.GetCredentialProviderIntegrationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialProviderIntegrations(
    request: CredentialProviderIntegration.GetCredentialProviderIntegrationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListCredentialProviderIntegrationDtoListDto,
    CredentialProviderIntegration.GetCredentialProviderIntegrationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/credential-integrations"),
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
        success: { kind: "json", schema: listCredentialProviderIntegrationDtoListDtoInternalSchema },
        errorFactory: CredentialProviderIntegration.GetCredentialProviderIntegrationsError,
      },
      options,
    );
  }

  /**
   * Patch a Credential Provider Integration
   *
   * @remarks
   * Patch a Credential Provider Integration identified by its ID.
   *
   * @returns Patched Credential Provider Integration
   *
   * @throws {@link CredentialProviderIntegration.PatchCredentialProviderIntegrationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchCredentialProviderIntegration(
    request: CredentialProviderIntegration.PatchCredentialProviderIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1CredentialIntegrationsResponse,
    CredentialProviderIntegration.PatchCredentialProviderIntegrationError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/credential-integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => credentialProviderIntegrationPatchDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1CredentialIntegrationsResponseInternalSchema },
        errorFactory: CredentialProviderIntegration.PatchCredentialProviderIntegrationError,
      },
      options,
    );
  }

  /**
   * Create a Credential Provider Integration
   *
   * @remarks
   * Create a Credential Provider Integration.
   *
   * @returns Created Credential Provider Integration
   *
   * @throws {@link CredentialProviderIntegration.PostCredentialProviderIntegrationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postCredentialProviderIntegration(
    request: CredentialProviderIntegration.PostCredentialProviderIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1CredentialIntegrationsResponse,
    CredentialProviderIntegration.PostCredentialProviderIntegrationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/credential-integrations"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1CredentialIntegrationsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1CredentialIntegrationsResponseInternalSchema },
        errorFactory: CredentialProviderIntegration.PostCredentialProviderIntegrationError,
      },
      options,
    );
  }

  /**
   * Update a Credential Provider Integration
   *
   * @remarks
   * Update a Credential Provider Integration.
   *
   * @returns Updated Credential Provider Integration
   *
   * @throws {@link CredentialProviderIntegration.PutCredentialProviderIntegrationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCredentialProviderIntegration(
    request: CredentialProviderIntegration.PutCredentialProviderIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1CredentialIntegrationsResponse,
    CredentialProviderIntegration.PutCredentialProviderIntegrationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/credential-integrations"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => apiV1CredentialIntegrationsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV1CredentialIntegrationsResponseInternalSchema },
        errorFactory: CredentialProviderIntegration.PutCredentialProviderIntegrationError,
      },
      options,
    );
  }
}

export namespace CredentialProviderIntegration {
  export type DeleteCredentialProviderIntegrationRequest = {
    /** ID of Credential Provider Integration */
    id: string;
  };

  export class DeleteCredentialProviderIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCredentialProviderIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderIntegrationRequest = {
    /** ID of Credential Provider Integration */
    id: string;
  };

  export class GetCredentialProviderIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderIntegrationListRequest = {
    /** Type of Credential Provider Integration */
    type: CredentialProviderIntegrationType;
  };

  export class GetCredentialProviderIntegrationListError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderIntegrationListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetCredentialProviderIntegrationsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
  };

  export class GetCredentialProviderIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialProviderIntegrationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchCredentialProviderIntegrationRequest = {
    /** ID of Credential Provider Integration */
    id: string;
    /** CredentialProviderIntegrationPatchDTO */
    body?: CredentialProviderIntegrationPatchDto;
  };

  export class PatchCredentialProviderIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchCredentialProviderIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostCredentialProviderIntegrationRequest = {
    /** CredentialProviderIntegrationDTO */
    body?: ApiV1CredentialIntegrationsRequest;
  };

  export class PostCredentialProviderIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostCredentialProviderIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutCredentialProviderIntegrationRequest = {
    /** CredentialProviderIntegrationDTO */
    body?: ApiV1CredentialIntegrationsRequest;
  };

  export class PutCredentialProviderIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutCredentialProviderIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
