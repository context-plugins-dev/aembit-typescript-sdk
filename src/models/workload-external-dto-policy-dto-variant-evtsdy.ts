import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import { trustProviderItemDtoSchema, type TrustProviderItemDto } from "./trust-provider-item-dto.js";
import {
  workloadServiceEndpointDtoInternalSchema,
  workloadServiceEndpointDtoSchema,
  type WorkloadServiceEndpointDto,
} from "./workload-service-endpoint-dto.js";

/** Details of the Client Workload associated with this Access Policy */
export type WorkloadExternalDtoPolicyDtoVariantEvtsdy = {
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
  trustProviders?: TrustProviderItemDto[] | null;
  credentialProviderId?: string | null;
  credentialProviderText?: string | null;
  workloadServiceEndpoints?: string[] | null;
  /** Service Endpoint for a Server Workload */
  serviceEndpoint?: WorkloadServiceEndpointDto;
  type?: string | null;
};

const workloadExternalDtoPolicyDtoVariantEvtsdyProperties: s.Shape<WorkloadExternalDtoPolicyDtoVariantEvtsdy> =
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
    trustProviders: s.optionalNullable(s.array(s.lazy(() => trustProviderItemDtoSchema))),
    credentialProviderId: s.optionalNullable(s.string()),
    credentialProviderText: s.optionalNullable(s.string()),
    workloadServiceEndpoints: s.optionalNullable(s.array(s.string())),
    serviceEndpoint: s.optional(s.lazy(() => workloadServiceEndpointDtoInternalSchema)),
    type: s.optionalNullable(s.string()),
  };

export const workloadExternalDtoPolicyDtoVariantEvtsdyInternalSchema: Schema<WorkloadExternalDtoPolicyDtoVariantEvtsdy> =
  s.object<WorkloadExternalDtoPolicyDtoVariantEvtsdy>(workloadExternalDtoPolicyDtoVariantEvtsdyProperties);

export const workloadExternalDtoPolicyDtoVariantEvtsdySchema: Schema<WorkloadExternalDtoPolicyDtoVariantEvtsdy> =
  s.lazySchema(() =>
    s.object<WorkloadExternalDtoPolicyDtoVariantEvtsdy>({
      ...workloadExternalDtoPolicyDtoVariantEvtsdyProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
      workloadServiceEndpoints: s.optionalNullable(s.array(s.string()).check(s.maxLength(1))),
      serviceEndpoint: s.optional(s.lazy(() => workloadServiceEndpointDtoSchema)),
    }),
  );
