import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TrustProviderItemDto = {
  externalId?: string;
  name?: string | null;
};

export const trustProviderItemDtoSchema: Schema<TrustProviderItemDto> = s.object<TrustProviderItemDto>({
  externalId: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
});
