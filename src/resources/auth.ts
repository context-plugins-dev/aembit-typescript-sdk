import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { authRequestInternalSchema, type AuthRequest } from "../models/auth-request.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { tokenDtoInternalSchema, type TokenDto } from "../models/token-dto.js";
import type { Servers } from "../servers.js";

export class Auth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Authenticate to the Edge API
   *
   * @remarks
   * Bootstraps a session with the Aembit Edge API. This endpoint authenticates a Client Workload by
   * verifying its identity against a specific Aembit Trust Provider. The Trust Provider must be
   * configured in the Aembit Console to match the environment where the workload is running.
   * Supported Trust Provider types include AWS Metadata Service, AWS Role, GCP Identity Token,
   * GitHub Action ID Token, GitLab Job ID Token, Kubernetes Service Account, OIDC ID Token, and
   * Terraform Cloud Identity Token.
   *
   * @returns Successfully retrieved access token
   *
   * @throws {@link Auth.EdgeApiAuthError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  edgeApiAuth(
    request: Auth.EdgeApiAuthRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TokenDto, Auth.EdgeApiAuthError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/edge/v1/auth"),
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
          schema: s.optional(s.lazy(() => authRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: tokenDtoInternalSchema },
        errorFactory: Auth.EdgeApiAuthError,
      },
      options,
    );
  }
}

export namespace Auth {
  export type EdgeApiAuthRequest = {
    /**
     * The Resource Set ID corresponding to the Trust Provider you want to authenticate with. If not
     * specified, the default Resource Set will be used.
     */
    xAembitResourceSet?: string;
    body?: AuthRequest;
  };

  export class EdgeApiAuthError extends ApiError {
    declare readonly payload:
      | Declared<"genericResponseDto", GenericResponseDto>
      | Declared<"genericResponseDto2", GenericResponseDto>
      | Declared<"genericResponseDto3", GenericResponseDto>
      | Declared<"genericResponseDto4", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<EdgeApiAuthError> = [
      { on: 400, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
      { on: 401, kind: "genericResponseDto2", decode: { kind: "json", schema: genericResponseDtoSchema } },
      { on: 429, kind: "genericResponseDto3", decode: { kind: "json", schema: genericResponseDtoSchema } },
      { on: 500, kind: "genericResponseDto4", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
