import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { auditLogDtoSchema, type AuditLogDto } from "../models/audit-log-dto.js";
import { auditLogListDtoSchema, type AuditLogListDto } from "../models/audit-log-list-dto.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class AuditLog {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get an Audit Log event
   *
   * @remarks
   * Get an Audit Log event identified by its ID.
   *
   * @returns Audit Log
   *
   * @throws {@link AuditLog.GetAuditLogError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuditLog(
    request: AuditLog.GetAuditLogRequest,
    options?: RequestOptions,
  ): ApiPromise<AuditLogDto, AuditLog.GetAuditLogError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/audit-logs/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: auditLogDtoSchema },
        errorFactory: AuditLog.GetAuditLogError,
      },
      options,
    );
  }

  /**
   * Get a page of Audit Log events
   *
   * @remarks
   * Get a page of Audit Log events.
   *
   * @returns Page of Audit Logs
   *
   * @throws {@link AuditLog.GetAuditLogsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuditLogs(
    request: AuditLog.GetAuditLogsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AuditLogListDto, AuditLog.GetAuditLogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/audit-logs"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per-page", value: request.perPage, schema: s.defaulted(s.int(), 100) },
          { name: "order", value: request.order, schema: s.optional(s.string()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "span-last-minutes", value: request.spanLastMinutes, schema: s.defaulted(s.int(), 0) },
          { name: "span-last-days", value: request.spanLastDays, schema: s.defaulted(s.int(), 30) },
          { name: "start-date", value: request.startDate, schema: s.optional(s.dateTime()) },
          { name: "end-date", value: request.endDate, schema: s.optional(s.dateTime()) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "severity", value: request.severity, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: auditLogListDtoSchema },
        errorFactory: AuditLog.GetAuditLogsError,
      },
      options,
    );
  }
}

export namespace AuditLog {
  export type GetAuditLogRequest = {
    /** ID of Audit Log */
    id: string;
    xAembitResourceSet?: string;
  };

  export class GetAuditLogError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuditLogError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type GetAuditLogsRequest = {
    /** @default 1 */
    page?: number;
    /** @default 100 */
    perPage?: number;
    order?: string;
    search?: string;
    /** @default 0 */
    spanLastMinutes?: number;
    /** @default 30 */
    spanLastDays?: number;
    startDate?: Date;
    endDate?: Date;
    category?: string;
    severity?: string;
    xAembitResourceSet?: string;
  };

  export class GetAuditLogsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuditLogsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
