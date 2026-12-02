import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { credentialsRequestSchema, type CredentialsRequest } from "../models/credentials-request.js";
import { credentialsResponseSchema, type CredentialsResponse } from "../models/credentials-response.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import type { Servers } from "../servers.js";

export class Credentials {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get credentials for a Client Workload
   *
   * @remarks
   * Retrieves credentials for a Client Workload based on configured Access Policies
   *
   * @returns Credentials returned for specified Client Workload
   *
   * @throws {@link Credentials.EdgeApiGetCredentialsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  edgeApiGetCredentials(
    request: Credentials.EdgeApiGetCredentialsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CredentialsResponse, Credentials.EdgeApiGetCredentialsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/edge/v1/credentials"),
        auth: this.#auth.edgeApiAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Aembit-ResourceSet", value: request.xAembitResourceSet, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => credentialsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: credentialsResponseSchema },
        errorFactory: Credentials.EdgeApiGetCredentialsError,
      },
      options,
    );
  }
}

export namespace Credentials {
  export type EdgeApiGetCredentialsRequest = {
    /**
     * The Resource Set ID of the Access Policy to be used for this credential request. If not
     * specified, the default Resource Set will be used.
     */
    xAembitResourceSet?: string;
    body?: CredentialsRequest;
  };

  export class EdgeApiGetCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"genericResponseDto", GenericResponseDto>
      | Declared<"genericResponseDto2", GenericResponseDto>
      | Declared<"genericResponseDto3", GenericResponseDto>
      | Declared<"credentialsResponse", CredentialsResponse>
      | Declared<"genericResponseDto4", GenericResponseDto>
      | Declared<"genericResponseDto5", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<EdgeApiGetCredentialsError> = [
      { on: 400, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
      { on: 401, kind: "genericResponseDto2", decode: { kind: "json", schema: genericResponseDtoSchema } },
      { on: 403, kind: "genericResponseDto3", decode: { kind: "json", schema: genericResponseDtoSchema } },
      { on: 404, kind: "credentialsResponse", decode: { kind: "json", schema: credentialsResponseSchema } },
      { on: 429, kind: "genericResponseDto4", decode: { kind: "json", schema: genericResponseDtoSchema } },
      { on: 500, kind: "genericResponseDto5", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
