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
  integrationPatchDtoInternalSchema,
  type IntegrationPatchDto,
} from "../models/integration-patch-dto.js";
import {
  integrationV2DtoIntegrationListDtoInternalSchema,
  type IntegrationV2DtoIntegrationListDto,
} from "../models/integration-v2-dto-integration-list-dto.js";
import {
  apiV2IntegrationsRequestInternalSchema,
  type ApiV2IntegrationsRequest,
} from "../models/unions/api-v2-integrations-request.js";
import {
  apiV2IntegrationsResponseInternalSchema,
  type ApiV2IntegrationsResponse,
} from "../models/unions/api-v2-integrations-response.js";
import type { Servers } from "../servers.js";

export class IntegrationV2 {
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
   * @throws {@link IntegrationV2.DeleteIntegration2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegration2(
    request: IntegrationV2.DeleteIntegration2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, IntegrationV2.DeleteIntegration2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v2/integrations/{id}"),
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
        errorFactory: IntegrationV2.DeleteIntegration2Error,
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
   * @throws {@link IntegrationV2.GetIntegration2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegration2(
    request: IntegrationV2.GetIntegration2Request,
    options?: RequestOptions,
  ): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.GetIntegration2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/integrations/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV2IntegrationsResponseInternalSchema },
        errorFactory: IntegrationV2.GetIntegration2Error,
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
   * @throws {@link IntegrationV2.GetIntegrations2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegrations2(
    request: IntegrationV2.GetIntegrations2Request = {},
    options?: RequestOptions,
  ): ApiPromise<IntegrationV2DtoIntegrationListDto, IntegrationV2.GetIntegrations2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v2/integrations"),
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
        success: { kind: "json", schema: integrationV2DtoIntegrationListDtoInternalSchema },
        errorFactory: IntegrationV2.GetIntegrations2Error,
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
   * @throws {@link IntegrationV2.PatchIntegration2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchIntegration2(
    request: IntegrationV2.PatchIntegration2Request,
    options?: RequestOptions,
  ): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.PatchIntegration2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v2/integrations/{id}"),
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
        success: { kind: "json", schema: apiV2IntegrationsResponseInternalSchema },
        errorFactory: IntegrationV2.PatchIntegration2Error,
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
   * @throws {@link IntegrationV2.PostIntegration2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postIntegration2(
    request: IntegrationV2.PostIntegration2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.PostIntegration2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v2/integrations"),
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
          schema: s.optional(s.lazy(() => apiV2IntegrationsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV2IntegrationsResponseInternalSchema },
        errorFactory: IntegrationV2.PostIntegration2Error,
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
   * @throws {@link IntegrationV2.PutIntegration2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putIntegration2(
    request: IntegrationV2.PutIntegration2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV2IntegrationsResponse, IntegrationV2.PutIntegration2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v2/integrations"),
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
          schema: s.optional(s.lazy(() => apiV2IntegrationsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: apiV2IntegrationsResponseInternalSchema },
        errorFactory: IntegrationV2.PutIntegration2Error,
      },
      options,
    );
  }
}

export namespace IntegrationV2 {
  export type DeleteIntegration2Request = {
    /** ID of Integration */
    id: string;
    xAembitResourceSet?: string;
  };

  export class DeleteIntegration2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegration2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetIntegration2Request = {
    /** ID of Integration */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetIntegration2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegration2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetIntegrations2Request = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    xAembitResourceSet?: string;
  };

  export class GetIntegrations2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrations2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchIntegration2Request = {
    /** ID of Integration */
    id: string;
    xAembitResourceSet?: string;
    /** IntegrationPatchDTO */
    body?: IntegrationPatchDto;
  };

  export class PatchIntegration2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchIntegration2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostIntegration2Request = {
    xAembitResourceSet?: string;
    /** IntegrationV2DTO */
    body?: ApiV2IntegrationsRequest;
  };

  export class PostIntegration2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostIntegration2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutIntegration2Request = {
    xAembitResourceSet?: string;
    /** IntegrationV2DTO */
    body?: ApiV2IntegrationsRequest;
  };

  export class PutIntegration2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutIntegration2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
