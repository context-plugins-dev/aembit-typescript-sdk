import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  authorizationEventDtoInternalSchema,
  type AuthorizationEventDto,
} from "../models/authorization-event-dto.js";
import {
  authorizationEventListDtoInternalSchema,
  type AuthorizationEventListDto,
} from "../models/authorization-event-list-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class AccessAuthorizationEvent {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get an Access Authorization Event
   *
   * @remarks
   * Get an Access Authorization Event identified by its ID.
   *
   * @returns Access Authorization Event
   *
   * @throws {@link AccessAuthorizationEvent.GetAccessAuthorizationEventError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessAuthorizationEvent(
    request: AccessAuthorizationEvent.GetAccessAuthorizationEventRequest,
    options?: RequestOptions,
  ): ApiPromise<AuthorizationEventDto, AccessAuthorizationEvent.GetAccessAuthorizationEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/authorization-events/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: authorizationEventDtoInternalSchema },
        errorFactory: AccessAuthorizationEvent.GetAccessAuthorizationEventError,
      },
      options,
    );
  }

  /**
   * Get a page of Access Authorization Events
   *
   * @remarks
   * Get a page of Access Authorization Events.
   *
   * @returns Page of Access Authorization Events
   *
   * @throws {@link AccessAuthorizationEvent.GetAccessAuthorizationEventsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessAuthorizationEvents(
    request: AccessAuthorizationEvent.GetAccessAuthorizationEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AuthorizationEventListDto, AccessAuthorizationEvent.GetAccessAuthorizationEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/authorization-events"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "span-last-minutes", value: request.spanLastMinutes, schema: s.defaulted(s.int(), 0) },
          { name: "span-last-hours", value: request.spanLastHours, schema: s.defaulted(s.int(), 24) },
          { name: "start-date", value: request.startDate, schema: s.optional(s.dateTime()) },
          { name: "end-date", value: request.endDate, schema: s.optional(s.dateTime()) },
          { name: "severity", value: request.severity, schema: s.optional(s.string()) },
          { name: "event-type", value: request.eventType, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: authorizationEventListDtoInternalSchema },
        errorFactory: AccessAuthorizationEvent.GetAccessAuthorizationEventsError,
      },
      options,
    );
  }
}

export namespace AccessAuthorizationEvent {
  export type GetAccessAuthorizationEventRequest = {
    /** ID of Access Authorization Event */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessAuthorizationEventError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessAuthorizationEventError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAccessAuthorizationEventsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    order?: string;
    search?: string;
    /** @default 0 */
    spanLastMinutes?: number;
    /** @default 24 */
    spanLastHours?: number;
    startDate?: Date;
    endDate?: Date;
    severity?: string;
    eventType?: string;
    xAembitResourceSet?: string;
  };

  export class GetAccessAuthorizationEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessAuthorizationEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
