import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Authentication configuration */
export type WorkloadServiceAuthenticationDto2 = {
  /** Authentication Method */
  method: string;
  /** Authentication Scheme */
  scheme: string;
  /** Authentication Configuration */
  config?: string | null;
};

const workloadServiceAuthenticationDto2Properties: s.Shape<WorkloadServiceAuthenticationDto2> = {
  method: s.string(),
  scheme: s.string(),
  config: s.optionalNullable(s.string()),
};

export const workloadServiceAuthenticationDto2InternalSchema: Schema<WorkloadServiceAuthenticationDto2> =
  s.object<WorkloadServiceAuthenticationDto2>(workloadServiceAuthenticationDto2Properties);

export const workloadServiceAuthenticationDto2Schema: Schema<WorkloadServiceAuthenticationDto2> =
  s.lazySchema(() =>
    s.object<WorkloadServiceAuthenticationDto2>({
      ...workloadServiceAuthenticationDto2Properties,
      method: s.string().check(s.minLength(1)),
      scheme: s.string().check(s.minLength(1)),
    }),
  );
