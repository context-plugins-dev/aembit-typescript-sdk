import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Kubernetes-specific attestation data for Kubernetes pod identification */
export type K8SDto = {
  /** Kubernetes service account JWT token */
  serviceAccountToken?: string | null;
};

export const k8SDtoSchema: Schema<K8SDto> = s.object<K8SDto>({
  serviceAccountToken: s.optionalNullable(s.string()),
});
