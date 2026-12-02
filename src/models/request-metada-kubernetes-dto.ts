import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RequestMetadaKubernetesDto = {
  namespace?: string | null;
  podName?: string | null;
  serviceAccountName?: string | null;
  serviceAccountUid?: string | null;
};

export const requestMetadaKubernetesDtoSchema: Schema<RequestMetadaKubernetesDto> =
  s.object<RequestMetadaKubernetesDto>({
    namespace: s.optionalNullable(s.string()),
    podName: s.optionalNullable(s.string()),
    serviceAccountName: s.optionalNullable(s.string()),
    serviceAccountUid: s.optionalNullable(s.string()),
    _keysMap: {
      serviceAccountUid: "serviceAccountUID",
    },
  });
