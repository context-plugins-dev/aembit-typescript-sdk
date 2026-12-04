import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  clientWorkloadIdentityDtoInternalSchema,
  clientWorkloadIdentityDtoSchema,
  type ClientWorkloadIdentityDto,
} from "./client-workload-identity-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Details of the Client Workload associated with this Access Policy */
export type ClientWorkloadExternalDtoPolicyExternalDto = {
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
  /** ID of the Resource Set in which this Access Entity exists */
  resourceSet: string;
  identities?: ClientWorkloadIdentityDto[] | null;
  /** Standalone Certificate Authority associated with this Client Workload */
  standaloneCertificateAuthority?: string | null;
  /** Whether SSO is enforced for MCP authorization */
  enforceSso?: boolean;
  type?: string | null;
  /** Access Policies associated with this Client Workload */
  accessPolicyCount?: number;
  ssoIdentityProviders?: string[] | null;
};

const clientWorkloadExternalDtoPolicyExternalDtoProperties: s.Shape<ClientWorkloadExternalDtoPolicyExternalDto> =
  {
    externalId: s.optional(s.string()),
    name: s.string(),
    description: s.optionalNullable(s.string()),
    isActive: s.boolean(),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
    createdAt: s.optional(s.dateTime()),
    modifiedAt: s.optionalNullable(s.dateTime()),
    createdBy: s.optionalNullable(s.string()),
    modifiedBy: s.optionalNullable(s.string()),
    resourceSet: s.string(),
    identities: s.optionalNullable(s.array(s.lazy(() => clientWorkloadIdentityDtoInternalSchema))),
    standaloneCertificateAuthority: s.optionalNullable(s.string()),
    enforceSso: s.optional(s.boolean()),
    type: s.optionalNullable(s.string()),
    accessPolicyCount: s.optional(s.int()),
    ssoIdentityProviders: s.optionalNullable(s.array(s.string())),
  };

export const clientWorkloadExternalDtoPolicyExternalDtoInternalSchema: Schema<ClientWorkloadExternalDtoPolicyExternalDto> =
  s.object<ClientWorkloadExternalDtoPolicyExternalDto>(clientWorkloadExternalDtoPolicyExternalDtoProperties);

export const clientWorkloadExternalDtoPolicyExternalDtoSchema: Schema<ClientWorkloadExternalDtoPolicyExternalDto> =
  s.lazySchema(() =>
    s.object<ClientWorkloadExternalDtoPolicyExternalDto>({
      ...clientWorkloadExternalDtoPolicyExternalDtoProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      identities: s.optionalNullable(s.array(s.lazy(() => clientWorkloadIdentityDtoSchema))),
    }),
  );
