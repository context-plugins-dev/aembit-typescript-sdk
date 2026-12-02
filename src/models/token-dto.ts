import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** OAuth2-style access token response with expiration details */
export type TokenDto = {
  /** Bearer token for authenticating subsequent API requests */
  accessToken: string;
  /** Refresh token to obtain new access tokens for future API authentication requests */
  refreshToken?: string | null;
  /** Token type, typically 'Bearer' for OAuth2-style tokens */
  tokenType: string;
  /** Token expiration time in seconds from issuance */
  expiresIn: number;
};

const tokenDtoProperties: s.Shape<TokenDto> = {
  accessToken: s.string(),
  refreshToken: s.optionalNullable(s.string()),
  tokenType: s.string(),
  expiresIn: s.int(),
};

export const tokenDtoInternalSchema: Schema<TokenDto> = s.object<TokenDto>(tokenDtoProperties);

export const tokenDtoSchema: Schema<TokenDto> = s.lazySchema(() =>
  s.object<TokenDto>({
    ...tokenDtoProperties,
    accessToken: s.string().check(s.minLength(1)),
    tokenType: s.string().check(s.minLength(1)),
  }),
);
