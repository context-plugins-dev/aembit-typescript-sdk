import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import {
  workloadServiceEndpointDto2InternalSchema,
  workloadServiceEndpointDto2Schema,
  type WorkloadServiceEndpointDto2,
} from "./workload-service-endpoint-dto2.js";

/** Details of the Server Workload associated with this Access Policy */
export type ServerWorkloadExternalDto1 = {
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
  /** Service Endpoint of the Server Workload */
  serviceEndpoint: WorkloadServiceEndpointDto2;
  /** Type of Server Workload */
  type?: string | null;
  /** Access Policies associated with this Server Workload */
  accessPolicyCount?: number;
};

const serverWorkloadExternalDto1Properties: s.Shape<ServerWorkloadExternalDto1> = {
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
  serviceEndpoint: workloadServiceEndpointDto2InternalSchema,
  type: s.optionalNullable(s.string()),
  accessPolicyCount: s.optional(s.int()),
};

export const serverWorkloadExternalDto1InternalSchema: Schema<ServerWorkloadExternalDto1> =
  s.object<ServerWorkloadExternalDto1>(serverWorkloadExternalDto1Properties);

export const serverWorkloadExternalDto1Schema: Schema<ServerWorkloadExternalDto1> = s.lazySchema(() =>
  s.object<ServerWorkloadExternalDto1>({
    ...serverWorkloadExternalDto1Properties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    serviceEndpoint: workloadServiceEndpointDto2Schema,
  }),
);
