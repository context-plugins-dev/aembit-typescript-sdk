import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { eventDtoSchema, type EventDto } from "../models/event-dto.js";
import { eventListDtoSchema, type EventListDto } from "../models/event-list-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class WorkloadEvent {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get a Workload Event
   *
   * @remarks
   * Get a Workload Event.
   *
   * @returns Workload Event
   *
   * @throws {@link WorkloadEvent.GetWorkloadEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkloadEvent(
    request: WorkloadEvent.GetWorkloadEventRequest,
    options?: RequestOptions,
  ): ApiPromise<EventDto, WorkloadEvent.GetWorkloadEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/workload-events/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventDtoSchema },
        errorFactory: WorkloadEvent.GetWorkloadEventError,
      },
      options,
    );
  }

  /**
   * Get a page of Workload Events
   *
   * @remarks
   * Get a page of Workload Events.
   *
   * @returns Page of Workload Events
   *
   * @throws {@link WorkloadEvent.GetWorkloadEventsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkloadEvents(
    request: WorkloadEvent.GetWorkloadEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EventListDto, WorkloadEvent.GetWorkloadEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/workload-events"),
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
          {
            name: "application-protocol",
            value: request.applicationProtocol,
            schema: s.optional(s.string()),
          },
          { name: "severity", value: request.severity, schema: s.optional(s.string()) },
          { name: "source-workload", value: request.sourceWorkload, schema: s.optional(s.array(s.string())) },
          { name: "target-workload", value: request.targetWorkload, schema: s.optional(s.array(s.string())) },
          { name: "user-id", value: request.userId, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventListDtoSchema },
        errorFactory: WorkloadEvent.GetWorkloadEventsError,
      },
      options,
    );
  }
}

export namespace WorkloadEvent {
  export type GetWorkloadEventRequest = {
    /** ID of Workload Event */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetWorkloadEventError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkloadEventError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetWorkloadEventsRequest = {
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
    applicationProtocol?: string;
    severity?: string;
    sourceWorkload?: string[];
    targetWorkload?: string[];
    userId?: string;
    xAembitResourceSet?: string;
  };

  export class GetWorkloadEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkloadEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
