import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UserTokensDto = {
  id?: string;
  name?: string | null;
  verified?: boolean;
  createdAt?: Date;
};

export const userTokensDtoSchema: Schema<UserTokensDto> = s.object<UserTokensDto>({
  id: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  verified: s.optional(s.boolean()),
  createdAt: s.optional(s.dateTime()),
});
