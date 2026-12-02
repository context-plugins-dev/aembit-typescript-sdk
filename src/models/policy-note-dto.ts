import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Individual Note created for an Access Policy */
export type PolicyNoteDto = {
  /** Note added to an Access Policy by a User */
  note: string;
  /** Timestamp the Note was created */
  createdAt?: Date;
  /** Email address of the User who created the Access Policy Note */
  createdBy?: string | null;
};

const policyNoteDtoProperties: s.Shape<PolicyNoteDto> = {
  note: s.string(),
  createdAt: s.optional(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
};

export const policyNoteDtoInternalSchema: Schema<PolicyNoteDto> =
  s.object<PolicyNoteDto>(policyNoteDtoProperties);

export const policyNoteDtoSchema: Schema<PolicyNoteDto> = s.lazySchema(() =>
  s.object<PolicyNoteDto>({
    ...policyNoteDtoProperties,
    note: s.string().check(s.minLength(1), s.maxLength(1024)),
  }),
);
