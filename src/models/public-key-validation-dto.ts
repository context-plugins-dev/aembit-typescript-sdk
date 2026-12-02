import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Response to a request for Public Key Validation */
export type PublicKeyValidationDto = {
  /** True if the Public Key was valid, False otherwise */
  isValidContent?: boolean;
  /** Thumbprint of the Public Key */
  thumbprint?: string | null;
  /** Expiration of the Public Key Certificate */
  expirationDate?: Date | null;
  /** Expiration of the Public Key Certificate in String Format */
  expirationDateString?: string | null;
  /** Subject of the Public Key Certificate */
  certificateSubject?: string | null;
  /** Serial Number of the Public Key Certificate */
  serialNumber?: string | null;
  /** Message describing why the Public Key was not valid if IsValidContent is False */
  message?: string | null;
  /** Certificate or Public Key */
  pemType?: string | null;
};

export const publicKeyValidationDtoSchema: Schema<PublicKeyValidationDto> = s.object<PublicKeyValidationDto>({
  isValidContent: s.optional(s.boolean()),
  thumbprint: s.optionalNullable(s.string()),
  expirationDate: s.optionalNullable(s.dateTime()),
  expirationDateString: s.optionalNullable(s.string()),
  certificateSubject: s.optionalNullable(s.string()),
  serialNumber: s.optionalNullable(s.string()),
  message: s.optionalNullable(s.string()),
  pemType: s.optionalNullable(s.string()),
});
