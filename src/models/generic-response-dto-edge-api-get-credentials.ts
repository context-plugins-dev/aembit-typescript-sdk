import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** DTO for a Generic API Response */
export type GenericResponseDtoEdgeApiGetCredentials = {
  /** True if the API call was successful, False otherwise */
  success?: boolean;
  /** Message to indicate why the API call failed */
  message?: string | null;
  /** Unique identifier of the API response */
  id?: number;
};

export const genericResponseDtoEdgeApiGetCredentialsSchema: Schema<GenericResponseDtoEdgeApiGetCredentials> =
  s.object<GenericResponseDtoEdgeApiGetCredentials>({
    success: s.optional(s.boolean()),
    message: s.optionalNullable(s.string()),
    id: s.optional(s.int()),
  });
