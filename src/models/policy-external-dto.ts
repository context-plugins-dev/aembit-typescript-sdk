import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  accessConditionDtoInternalSchema,
  accessConditionDtoSchema,
  type AccessConditionDto,
} from "./access-condition-dto.js";
import {
  clientWorkloadExternalDtoPolicyExternalDtoInternalSchema,
  clientWorkloadExternalDtoPolicyExternalDtoSchema,
  type ClientWorkloadExternalDtoPolicyExternalDto,
} from "./client-workload-external-dto-policy-external-dto.js";
import {
  credentialProviderDtoPolicyExternalDtoInternalSchema,
  credentialProviderDtoPolicyExternalDtoSchema,
  type CredentialProviderDtoPolicyExternalDto,
} from "./credential-provider-dto-policy-external-dto.js";
import { policyNoteDtoInternalSchema, policyNoteDtoSchema, type PolicyNoteDto } from "./policy-note-dto.js";
import {
  serverWorkloadExternalDtoPolicyExternalDtoInternalSchema,
  serverWorkloadExternalDtoPolicyExternalDtoSchema,
  type ServerWorkloadExternalDtoPolicyExternalDto,
} from "./server-workload-external-dto-policy-external-dto.js";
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
  clientWorkload?: ClientWorkloadExternalDtoPolicyExternalDto;
  /** Details of the Trust Providers associated with this Access Policy */
  trustProviders?: TrustProviderDto[] | null;
  /** Details of the Access Conditions associated with this Access Policy */
  accessConditions?: AccessConditionDto[] | null;
  /** Details of the Content Security associated with this Access Policy */
  contentSecurity?: ContentSecurity[] | null;
  /** Credential Provider associated with this Access Policy */
  credentialProvider?: CredentialProviderDtoPolicyExternalDto;
  /** Details of the Server Workload associated with this Access Policy */
  serverWorkload?: ServerWorkloadExternalDtoPolicyExternalDto;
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
  clientWorkload: s.optional(s.lazy(() => clientWorkloadExternalDtoPolicyExternalDtoInternalSchema)),
  trustProviders: s.optionalNullable(s.array(s.lazy(() => trustProviderDtoInternalSchema))),
  accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionDtoInternalSchema))),
  contentSecurity: s.optionalNullable(s.array(s.lazy(() => contentSecurityInternalSchema))),
  credentialProvider: s.optional(s.lazy(() => credentialProviderDtoPolicyExternalDtoInternalSchema)),
  serverWorkload: s.optional(s.lazy(() => serverWorkloadExternalDtoPolicyExternalDtoInternalSchema)),
  policyNotes: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoInternalSchema))),
};

export const policyExternalDtoInternalSchema: Schema<PolicyExternalDto> =
  s.object<PolicyExternalDto>(policyExternalDtoProperties);

export const policyExternalDtoSchema: Schema<PolicyExternalDto> = s.lazySchema(() =>
  s.object<PolicyExternalDto>({
    ...policyExternalDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    clientWorkload: s.optional(s.lazy(() => clientWorkloadExternalDtoPolicyExternalDtoSchema)),
    trustProviders: s.optionalNullable(s.array(s.lazy(() => trustProviderDtoSchema))),
    accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionDtoSchema))),
    contentSecurity: s.optionalNullable(s.array(s.lazy(() => contentSecuritySchema))),
    credentialProvider: s.optional(s.lazy(() => credentialProviderDtoPolicyExternalDtoSchema)),
    serverWorkload: s.optional(s.lazy(() => serverWorkloadExternalDtoPolicyExternalDtoSchema)),
    policyNotes: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoSchema))),
  }),
);
