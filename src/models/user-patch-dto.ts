import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UserPatchDto = {
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phoneNumber?: string | null;
  isActive?: boolean | null;
};

export const userPatchDtoSchema: Schema<UserPatchDto> = s.object<UserPatchDto>({
  email: s.optionalNullable(s.string()),
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  phoneNumber: s.optionalNullable(s.string()),
  isActive: s.optionalNullable(s.boolean()),
});
