import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  agentControllerDeviceCodeDtoSchema,
  type AgentControllerDeviceCodeDto,
} from "../models/agent-controller-device-code-dto.js";
import { agentControllerDtoInternalSchema, type AgentControllerDto } from "../models/agent-controller-dto.js";
import {
  agentControllerListDtoInternalSchema,
  type AgentControllerListDto,
} from "../models/agent-controller-list-dto.js";
import {
  agentControllerPatchDtoSchema,
  type AgentControllerPatchDto,
} from "../models/agent-controller-patch-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class AgentController {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an Agent Controller
   *
   * @remarks
   * Delete an Agent Controller identified by its ID.
   *
   * @returns Successfully deleted Agent Controller
   *
   * @throws {@link AgentController.DeleteAgentControllerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgentController(
    request: AgentController.DeleteAgentControllerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AgentController.DeleteAgentControllerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/agent-controllers/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AgentController.DeleteAgentControllerError,
      },
      options,
    );
  }

  /**
   * Get an Agent Controller
   *
   * @remarks
   * Get an Agent Controller identified by its ID.
   *
   * @returns Agent Controller
   *
   * @throws {@link AgentController.GetAgentControllerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentController(
    request: AgentController.GetAgentControllerRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentControllerDto, AgentController.GetAgentControllerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/agent-controllers/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: agentControllerDtoInternalSchema },
        errorFactory: AgentController.GetAgentControllerError,
      },
      options,
    );
  }

  /**
   * Get a page of Agent Controllers
   *
   * @remarks
   * Get a page of Agent Controllers.
   *
   * @returns Page of Agent Controllers
   *
   * @throws {@link AgentController.GetAgentControllersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentControllers(
    request: AgentController.GetAgentControllersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AgentControllerListDto, AgentController.GetAgentControllersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/agent-controllers"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
          { name: "group-by", value: request.groupBy, schema: s.optional(s.string()) },
          { name: "check-tls-type", value: request.checkTlsType, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: agentControllerListDtoInternalSchema },
        errorFactory: AgentController.GetAgentControllersError,
      },
      options,
    );
  }

  /**
   * Patch an Agent Controller
   *
   * @remarks
   * Patch an Agent Controller identified by its ID.
   *
   * @returns Patched Agent Controller
   *
   * @throws {@link AgentController.PatchAgentControllerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAgentController(
    request: AgentController.PatchAgentControllerRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentControllerDto, AgentController.PatchAgentControllerError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/agent-controllers/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentControllerPatchDtoSchema)),
        },
      },
      {
        success: { kind: "json", schema: agentControllerDtoInternalSchema },
        errorFactory: AgentController.PatchAgentControllerError,
      },
      options,
    );
  }

  /**
   * Create an Agent Controller
   *
   * @remarks
   * Create an Agent Controller.
   *
   * @returns Created Agent Controller
   *
   * @throws {@link AgentController.PostAgentControllerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAgentController(
    request: AgentController.PostAgentControllerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AgentControllerDto, AgentController.PostAgentControllerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/agent-controllers"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentControllerDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: agentControllerDtoInternalSchema },
        errorFactory: AgentController.PostAgentControllerError,
      },
      options,
    );
  }

  /**
   * Generate a Device Code for an Agent Controller
   *
   * @remarks
   * Generate a Device Code for an Agent Controller.
   *
   * @returns Agent Controller Device Code
   *
   * @throws {@link AgentController.PostAgentControllerDeviceCodeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAgentControllerDeviceCode(
    request: AgentController.PostAgentControllerDeviceCodeRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentControllerDeviceCodeDto, AgentController.PostAgentControllerDeviceCodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/agent-controllers/{agentControllerExternalId}/device-code",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "agentControllerExternalId", value: request.agentControllerExternalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: agentControllerDeviceCodeDtoSchema },
        errorFactory: AgentController.PostAgentControllerDeviceCodeError,
      },
      options,
    );
  }

  /**
   * Update an Agent Controller
   *
   * @remarks
   * Update an Agent Controller.
   *
   * @returns Updated Agent Controller
   *
   * @throws {@link AgentController.PutAgentControllerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAgentController(
    request: AgentController.PutAgentControllerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AgentControllerDto, AgentController.PutAgentControllerError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/agent-controllers"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentControllerDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: agentControllerDtoInternalSchema },
        errorFactory: AgentController.PutAgentControllerError,
      },
      options,
    );
  }
}

export namespace AgentController {
  export type DeleteAgentControllerRequest = {
    /** ID of Agent Controller */
    id: string;
  };

  export class DeleteAgentControllerError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentControllerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAgentControllerRequest = {
    /** ID of Agent Controller */
    id: string;
  };

  export class GetAgentControllerError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentControllerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAgentControllersRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    filter?: string;
    order?: string;
    groupBy?: string;
    /** @default false */
    checkTlsType?: boolean;
  };

  export class GetAgentControllersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentControllersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PatchAgentControllerRequest = {
    /** ID of Agent Controller */
    id: string;
    /** AgentControllerPatchDTO */
    body?: AgentControllerPatchDto;
  };

  export class PatchAgentControllerError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAgentControllerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAgentControllerRequest = {
    /** AgentControllerDTO */
    body?: AgentControllerDto;
  };

  export class PostAgentControllerError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAgentControllerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PostAgentControllerDeviceCodeRequest = {
    /** ID of Agent Controller */
    agentControllerExternalId: string;
  };

  export class PostAgentControllerDeviceCodeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAgentControllerDeviceCodeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type PutAgentControllerRequest = {
    /** AgentControllerDTO */
    body?: AgentControllerDto;
  };

  export class PutAgentControllerError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAgentControllerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
