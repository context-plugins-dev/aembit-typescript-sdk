import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Authentication configuration */
export type WorkloadServiceAuthenticationDtoWorkloadServiceEndpointDto = {
  /** Authentication Method */
  method: string;
  /** Authentication Scheme */
  scheme: string;
  /** Authentication Configuration */
  config?: string | null;
};

const workloadServiceAuthenticationDtoWorkloadServiceEndpointDtoProperties: s.Shape<WorkloadServiceAuthenticationDtoWorkloadServiceEndpointDto> =
  {
    method: s.string(),
    scheme: s.string(),
    config: s.optionalNullable(s.string()),
  };

export const workloadServiceAuthenticationDtoWorkloadServiceEndpointDtoInternalSchema: Schema<WorkloadServiceAuthenticationDtoWorkloadServiceEndpointDto> =
  s.object<WorkloadServiceAuthenticationDtoWorkloadServiceEndpointDto>(
    workloadServiceAuthenticationDtoWorkloadServiceEndpointDtoProperties,
  );

export const workloadServiceAuthenticationDtoWorkloadServiceEndpointDtoSchema: Schema<WorkloadServiceAuthenticationDtoWorkloadServiceEndpointDto> =
  s.lazySchema(() =>
    s.object<WorkloadServiceAuthenticationDtoWorkloadServiceEndpointDto>({
      ...workloadServiceAuthenticationDtoWorkloadServiceEndpointDtoProperties,
      method: s.string().check(s.minLength(1)),
      scheme: s.string().check(s.minLength(1)),
    }),
  );
