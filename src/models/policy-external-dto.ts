import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  accessConditionDtoInternalSchema,
  accessConditionDtoSchema,
  type AccessConditionDto,
} from "./access-condition-dto.js";
import {
  clientWorkloadExternalDto2InternalSchema,
  clientWorkloadExternalDto2Schema,
  type ClientWorkloadExternalDto2,
} from "./client-workload-external-dto2.js";
import {
  credentialProviderDto1InternalSchema,
  credentialProviderDto1Schema,
  type CredentialProviderDto1,
} from "./credential-provider-dto1.js";
import { policyNoteDtoInternalSchema, policyNoteDtoSchema, type PolicyNoteDto } from "./policy-note-dto.js";
import {
  serverWorkloadExternalDto1InternalSchema,
  serverWorkloadExternalDto1Schema,
  type ServerWorkloadExternalDto1,
} from "./server-workload-external-dto1.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import {
  trustProviderDtoInternalSchema,
  trustProviderDtoSchema,
  type TrustProviderDto,
} from "./trust-provider-dto.js";
import {
  contentSecurityInternalSchema,
  contentSecuritySchema,
  type ContentSecurity,
} from "./unions/content-security.js";

/** Individual Access Policy */
export type PolicyExternalDto = {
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
  /** Details of the Client Workload associated with this Access Policy */
  clientWorkload?: ClientWorkloadExternalDto2;
  /** Details of the Trust Providers associated with this Access Policy */
  trustProviders?: TrustProviderDto[] | null;
  /** Details of the Access Conditions associated with this Access Policy */
  accessConditions?: AccessConditionDto[] | null;
  /** Details of the Content Security associated with this Access Policy */
  contentSecurity?: ContentSecurity[] | null;
  /** Credential Provider associated with this Access Policy */
  credentialProvider?: CredentialProviderDto1;
  /** Details of the Server Workload associated with this Access Policy */
  serverWorkload?: ServerWorkloadExternalDto1;
  /** Policy Notes for this Access Policy */
  policyNotes?: PolicyNoteDto[] | null;
};

const policyExternalDtoProperties: s.Shape<PolicyExternalDto> = {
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
  clientWorkload: s.optional(s.lazy(() => clientWorkloadExternalDto2InternalSchema)),
  trustProviders: s.optionalNullable(s.array(s.lazy(() => trustProviderDtoInternalSchema))),
  accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionDtoInternalSchema))),
  contentSecurity: s.optionalNullable(s.array(s.lazy(() => contentSecurityInternalSchema))),
  credentialProvider: s.optional(s.lazy(() => credentialProviderDto1InternalSchema)),
  serverWorkload: s.optional(s.lazy(() => serverWorkloadExternalDto1InternalSchema)),
  policyNotes: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoInternalSchema))),
};

export const policyExternalDtoInternalSchema: Schema<PolicyExternalDto> =
  s.object<PolicyExternalDto>(policyExternalDtoProperties);

export const policyExternalDtoSchema: Schema<PolicyExternalDto> = s.lazySchema(() =>
  s.object<PolicyExternalDto>({
    ...policyExternalDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    clientWorkload: s.optional(s.lazy(() => clientWorkloadExternalDto2Schema)),
    trustProviders: s.optionalNullable(s.array(s.lazy(() => trustProviderDtoSchema))),
    accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionDtoSchema))),
    contentSecurity: s.optionalNullable(s.array(s.lazy(() => contentSecuritySchema))),
    credentialProvider: s.optional(s.lazy(() => credentialProviderDto1Schema)),
    serverWorkload: s.optional(s.lazy(() => serverWorkloadExternalDto1Schema)),
    policyNotes: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoSchema))),
  }),
);
