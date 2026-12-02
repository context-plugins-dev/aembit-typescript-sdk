import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ClientIdentifierExternalDto = {
  name?: string | null;
  displayName?: string | null;
  environmentPath?: string | null;
  isSupported?: boolean;
};

export const clientIdentifierExternalDtoSchema: Schema<ClientIdentifierExternalDto> =
  s.object<ClientIdentifierExternalDto>({
    name: s.optionalNullable(s.string()),
    displayName: s.optionalNullable(s.string()),
    environmentPath: s.optionalNullable(s.string()),
    isSupported: s.optional(s.boolean()),
  });
