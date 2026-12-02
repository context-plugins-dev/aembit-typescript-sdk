import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Represents a mapping of an SSO attribute to an Aembit role */
export type SsoStatementRoleMappingDto = {
  /** SSO Attribute name */
  attributeName?: string | null;
  /** SSO Attribute value */
  attributeValue?: string | null;
  /** Aembit Role ID */
  roleExternalId?: string;
};

export const ssoStatementRoleMappingDtoSchema: Schema<SsoStatementRoleMappingDto> =
  s.object<SsoStatementRoleMappingDto>({
    attributeName: s.optionalNullable(s.string()),
    attributeValue: s.optionalNullable(s.string()),
    roleExternalId: s.optional(s.string()),
  });
