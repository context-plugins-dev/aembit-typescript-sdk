import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  ssoStatementRoleMappingDtoSchema,
  type SsoStatementRoleMappingDto,
} from "./sso-statement-role-mapping-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** All Of SSOIdentityProviderDTO, SamlIdentityProviderDTO. */
export type SamlIdentityProviderDto = {
  type?: string;
  externalId?: string;
  /** Name of the Entity */
  name: string;
  /** Description of the Entity */
  description?: string | null;
  /** True/False value that determines if this entity is Active or Disabled */
  isActive: boolean;
  tags?: TagDto[] | null;
  createdAt?: Date;
  modifiedAt?: Date | null;
  createdBy?: string | null;
  modifiedBy?: string | null;
  /** Collection of mappings of SAML attributes to Aembit roles */
  ssoStatementRoleMappings?: SsoStatementRoleMappingDto[] | null;
  /** Whether user access via this Identity Provider is enabled */
  userAccessEnabled?: boolean;
  /** SAML Entity ID of the remote SSO Identity Provider */
  entityId?: string | null;
  /** Metadata URL of the remote SSO Identity Provider */
  metadataUrl?: string | null;
  /** Metadata XML content of the remote SSO Identity Provider */
  metadataXml?: string | null;
  serviceProviderEntityId?: string | null;
  serviceProviderSsoUrl?: string | null;
};

const samlIdentityProviderDtoProperties: s.Shape<SamlIdentityProviderDto> = {
  type: s.optional(s.string()),
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  ssoStatementRoleMappings: s.optionalNullable(s.array(s.lazy(() => ssoStatementRoleMappingDtoSchema))),
  userAccessEnabled: s.optional(s.boolean()),
  entityId: s.optionalNullable(s.string()),
  metadataUrl: s.optionalNullable(s.string()),
  metadataXml: s.optionalNullable(s.string()),
  serviceProviderEntityId: s.optionalNullable(s.string()),
  serviceProviderSsoUrl: s.optionalNullable(s.string()),
};

export const samlIdentityProviderDtoInternalSchema: Schema<SamlIdentityProviderDto> =
  s.object<SamlIdentityProviderDto>(samlIdentityProviderDtoProperties);

export const samlIdentityProviderDtoSchema: Schema<SamlIdentityProviderDto> = s.lazySchema(() =>
  s.object<SamlIdentityProviderDto>({
    ...samlIdentityProviderDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    metadataUrl: s.optionalNullable(s.string().check(s.pattern("https://.*"))),
  }),
);
