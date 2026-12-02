import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  serverWorkloadExternalDtoInternalSchema,
  serverWorkloadExternalDtoSchema,
  type ServerWorkloadExternalDto,
} from "./server-workload-external-dto.js";

/** Page of Server Workloads */
export type ServerWorkloadListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  statusCode?: number;
  recordsTotal?: number;
  serverWorkloads?: ServerWorkloadExternalDto[] | null;
};

const serverWorkloadListDtoProperties: s.Shape<ServerWorkloadListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  serverWorkloads: s.optionalNullable(s.array(s.lazy(() => serverWorkloadExternalDtoInternalSchema))),
};

export const serverWorkloadListDtoInternalSchema: Schema<ServerWorkloadListDto> =
  s.object<ServerWorkloadListDto>(serverWorkloadListDtoProperties);

export const serverWorkloadListDtoSchema: Schema<ServerWorkloadListDto> = s.lazySchema(() =>
  s.object<ServerWorkloadListDto>({
    ...serverWorkloadListDtoProperties,
    serverWorkloads: s.optionalNullable(s.array(s.lazy(() => serverWorkloadExternalDtoSchema))),
  }),
);
