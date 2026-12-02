import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TrustProviderSecretDto = {
  externalId?: string;
  name?: string | null;
  type?: string | null;
  subject?: string | null;
  expiresAt?: Date | null;
};

export const trustProviderSecretDtoSchema: Schema<TrustProviderSecretDto> = s.object<TrustProviderSecretDto>({
  externalId: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  type: s.optionalNullable(s.string()),
  subject: s.optionalNullable(s.string()),
  expiresAt: s.optionalNullable(s.dateTime()),
});
