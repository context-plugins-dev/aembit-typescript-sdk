import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { policyNoteDtoInternalSchema, policyNoteDtoSchema, type PolicyNoteDto } from "./policy-note-dto.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import {
  workloadExternalDtoPolicyDtoVariantEvtsdyInternalSchema,
  workloadExternalDtoPolicyDtoVariantEvtsdySchema,
  type WorkloadExternalDtoPolicyDtoVariantEvtsdy,
} from "./workload-external-dto-policy-dto-variant-evtsdy.js";
import {
  workloadExternalDtoPolicyDtoInternalSchema,
  workloadExternalDtoPolicyDtoSchema,
  type WorkloadExternalDtoPolicyDto,
} from "./workload-external-dto-policy-dto.js";

/** Individual Access Policy */
export type PolicyDto = {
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
  /** Credential Provider associated with this Access Policy */
  credentialProvider?: string | null;
  /** Trust Providers associated with this Access Policy */
  trustProviders?: string[] | null;
  /** Access Conditions associated with this Access Policy */
  accessConditions?: string[] | null;
  /** Content Security associated with this Access Policy */
  contentSecurity?: string[] | null;
  /** Client Workload associated with this Access Policy */
  clientWorkload: string;
  /** Server Workload associated with this Access Policy */
  serverWorkload: string;
  /** Details of the Client Workload associated with this Access Policy */
  clientWorkloadDetails?: WorkloadExternalDtoPolicyDtoVariantEvtsdy;
  /** Details of the Server Workload associated with this Access Policy */
  serverWorkloadDetails?: WorkloadExternalDtoPolicyDto;
  /** Policy Notes for this Access Policy */
  policyNotes?: PolicyNoteDto[] | null;
};

const policyDtoProperties: s.Shape<PolicyDto> = {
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
  credentialProvider: s.optionalNullable(s.string()),
  trustProviders: s.optionalNullable(s.array(s.string())),
  accessConditions: s.optionalNullable(s.array(s.string())),
  contentSecurity: s.optionalNullable(s.array(s.string())),
  clientWorkload: s.string(),
  serverWorkload: s.string(),
  clientWorkloadDetails: s.optional(s.lazy(() => workloadExternalDtoPolicyDtoVariantEvtsdyInternalSchema)),
  serverWorkloadDetails: s.optional(s.lazy(() => workloadExternalDtoPolicyDtoInternalSchema)),
  policyNotes: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoInternalSchema))),
};

export const policyDtoInternalSchema: Schema<PolicyDto> = s.object<PolicyDto>(policyDtoProperties);

export const policyDtoSchema: Schema<PolicyDto> = s.lazySchema(() =>
  s.object<PolicyDto>({
    ...policyDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    clientWorkloadDetails: s.optional(s.lazy(() => workloadExternalDtoPolicyDtoVariantEvtsdySchema)),
    serverWorkloadDetails: s.optional(s.lazy(() => workloadExternalDtoPolicyDtoSchema)),
    policyNotes: s.optionalNullable(s.array(s.lazy(() => policyNoteDtoSchema))),
  }),
);
