import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Authentication configuration for a Server Workload */
export type WorkloadServiceAuthenticationDto = {
  /** Authentication Method */
  method: string;
  /** Authentication Scheme */
  scheme: string;
  /** Authentication Configuration */
  config?: string | null;
};

const workloadServiceAuthenticationDtoProperties: s.Shape<WorkloadServiceAuthenticationDto> = {
  method: s.string(),
  scheme: s.string(),
  config: s.optionalNullable(s.string()),
};

export const workloadServiceAuthenticationDtoInternalSchema: Schema<WorkloadServiceAuthenticationDto> =
  s.object<WorkloadServiceAuthenticationDto>(workloadServiceAuthenticationDtoProperties);

export const workloadServiceAuthenticationDtoSchema: Schema<WorkloadServiceAuthenticationDto> = s.lazySchema(
  () =>
    s.object<WorkloadServiceAuthenticationDto>({
      ...workloadServiceAuthenticationDtoProperties,
      method: s.string().check(s.minLength(1)),
      scheme: s.string().check(s.minLength(1)),
    }),
);
