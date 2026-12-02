import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Environment variables available to the Client Workload */
export type EnvironmentDto = {
  /** Kubernetes pod name environment variable */
  k8SPodName?: string | null;
  /** Aembit Client Workload identifier environment variable */
  clientWorkloadId?: string | null;
  /** Kubernetes Trust Provider identifier environment variable */
  kubernetesProviderId?: string | null;
  /** Aembit Resource Set identifier environment variable */
  aembitResourceSetId?: string | null;
};

export const environmentDtoSchema: Schema<EnvironmentDto> = s.object<EnvironmentDto>({
  k8SPodName: s.optionalNullable(s.string()),
  clientWorkloadId: s.optionalNullable(s.string()),
  kubernetesProviderId: s.optionalNullable(s.string()),
  aembitResourceSetId: s.optionalNullable(s.string()),
  _keysMap: {
    k8SPodName: "K8S_POD_NAME",
    clientWorkloadId: "CLIENT_WORKLOAD_ID",
    kubernetesProviderId: "KUBERNETES_PROVIDER_ID",
    aembitResourceSetId: "AEMBIT_RESOURCE_SET_ID",
  },
});
