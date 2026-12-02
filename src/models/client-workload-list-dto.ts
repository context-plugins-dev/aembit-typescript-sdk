import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  clientWorkloadExternalDtoInternalSchema,
  clientWorkloadExternalDtoSchema,
  type ClientWorkloadExternalDto,
} from "./client-workload-external-dto.js";

/** Page of Client Workloads */
export type ClientWorkloadListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  statusCode?: number;
  recordsTotal?: number;
  clientWorkloads?: ClientWorkloadExternalDto[] | null;
};

const clientWorkloadListDtoProperties: s.Shape<ClientWorkloadListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  clientWorkloads: s.optionalNullable(s.array(s.lazy(() => clientWorkloadExternalDtoInternalSchema))),
};

export const clientWorkloadListDtoInternalSchema: Schema<ClientWorkloadListDto> =
  s.object<ClientWorkloadListDto>(clientWorkloadListDtoProperties);

export const clientWorkloadListDtoSchema: Schema<ClientWorkloadListDto> = s.lazySchema(() =>
  s.object<ClientWorkloadListDto>({
    ...clientWorkloadListDtoProperties,
    clientWorkloads: s.optionalNullable(s.array(s.lazy(() => clientWorkloadExternalDtoSchema))),
  }),
);
