import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { settingDtoInternalSchema, type SettingDto } from "../models/setting-dto.js";
import type { Servers } from "../servers.js";

export class Policy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Gets global compliance settings
   *
   * @remarks
   * Gets global compliance settings which control the rules for creating access policy and other
   * entities
   *
   * @returns A list of compliance settings
   *
   * @throws {@link Policy.GetComplianceSettings2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getComplianceSettings2(
    options?: RequestOptions,
  ): ApiPromise<SettingDto[], Policy.GetComplianceSettings2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/compliance-settings"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => settingDtoInternalSchema)) },
        errorFactory: Policy.GetComplianceSettings2Error,
      },
      options,
    );
  }

  /**
   * Updates a global compliance setting
   *
   * @returns Successfully updated a compliance setting
   *
   * @throws {@link Policy.UpdateComplianceSetting2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateComplianceSetting2(
    request: Policy.UpdateComplianceSetting2Request = {},
    options?: RequestOptions,
  ): ApiPromise<SettingDto, Policy.UpdateComplianceSetting2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/compliance-settings"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => settingDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: settingDtoInternalSchema },
        errorFactory: Policy.UpdateComplianceSetting2Error,
      },
      options,
    );
  }
}

export namespace Policy {
  export class GetComplianceSettings2Error extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetComplianceSettings2Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }

  export type UpdateComplianceSetting2Request = {
    /** SettingDTO */
    body?: SettingDto;
  };

  export class UpdateComplianceSetting2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateComplianceSetting2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
