import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { genericResponseDtoSchema, type GenericResponseDto } from "../models/generic-response-dto.js";
import { ssoSignInPolicyDtoSchema, type SsoSignInPolicyDto } from "../models/sso-sign-in-policy-dto.js";
import type { Servers } from "../servers.js";

export class SsoSignOnPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Update a SSO SignOn Policy
   *
   * @remarks
   * Update a SSO SignOn Policy.
   *
   * @returns Updated SSO SignOn Policy
   *
   * @throws {@link SsoSignOnPolicy.PutSsoSignonPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AembitError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putSsoSignonPolicy(
    request: SsoSignOnPolicy.PutSsoSignonPolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SsoSignInPolicyDto, SsoSignOnPolicy.PutSsoSignonPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/signin-policies/sso"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ssoSignInPolicyDtoSchema)),
        },
      },
      {
        success: { kind: "json", schema: ssoSignInPolicyDtoSchema },
        errorFactory: SsoSignOnPolicy.PutSsoSignonPolicyError,
      },
      options,
    );
  }
}

export namespace SsoSignOnPolicy {
  export type PutSsoSignonPolicyRequest = {
    /** SSOSignInPolicyDTO */
    body?: SsoSignInPolicyDto;
  };

  export class PutSsoSignonPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"genericResponseDto", GenericResponseDto>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutSsoSignonPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "genericResponseDto", decode: { kind: "json", schema: genericResponseDtoSchema } },
    ];
  }
}
