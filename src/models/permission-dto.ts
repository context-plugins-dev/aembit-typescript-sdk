import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Individual Permission details */
export type PermissionDto = {
  /** Name of the Permission Target */
  name?: string | null;
  /** True if this permission allows access to Read the Permission Target, False otherwise */
  read?: boolean;
  /** True if this permission allows access to Write the Permission Target, False otherwise */
  write?: boolean;
  /** True if this permission allows access to Write the Permission Target, False otherwise */
  isWritable?: boolean;
  /** True if this permission allows access to Read the Permission Target, False otherwise */
  isReadable?: boolean;
  /** Description of the Permission level */
  accessLevel?: string | null;
};

export const permissionDtoSchema: Schema<PermissionDto> = s.object<PermissionDto>({
  name: s.optionalNullable(s.string()),
  read: s.optional(s.boolean()),
  write: s.optional(s.boolean()),
  isWritable: s.optional(s.boolean()),
  isReadable: s.optional(s.boolean()),
  accessLevel: s.optionalNullable(s.string()),
});
