import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";
import {
  workloadServiceEndpointDto2InternalSchema,
  workloadServiceEndpointDto2Schema,
  type WorkloadServiceEndpointDto2,
} from "./workload-service-endpoint-dto2.js";

/** Individual Server Workload */
export type ServerWorkloadExternalDto = {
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

const serverWorkloadExternalDtoProperties: s.Shape<ServerWorkloadExternalDto> = {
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

export const serverWorkloadExternalDtoInternalSchema: Schema<ServerWorkloadExternalDto> =
  s.object<ServerWorkloadExternalDto>(serverWorkloadExternalDtoProperties);

export const serverWorkloadExternalDtoSchema: Schema<ServerWorkloadExternalDto> = s.lazySchema(() =>
  s.object<ServerWorkloadExternalDto>({
    ...serverWorkloadExternalDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    serviceEndpoint: workloadServiceEndpointDto2Schema,
  }),
);
