import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { awsDtoSchema, type AwsDto } from "./aws-dto.js";
import { azureAttestationDtoSchema, type AzureAttestationDto } from "./azure-attestation-dto.js";
import { gcpAttestationDtoSchema, type GcpAttestationDto } from "./gcp-attestation-dto.js";
import { hostDtoSchema, type HostDto } from "./host-dto.js";
import {
  identityTokenAttestationDtoSchema,
  type IdentityTokenAttestationDto,
} from "./identity-token-attestation-dto.js";
import { k8SDtoSchema, type K8SDto } from "./k8-sdto.js";
import { osDtoSchema, type OsDto } from "./os-dto.js";

/**
 * Identity and attestation details for the client workload requesting credentials. Populate this
 * object with the same workload identity context used for /edge/v1/auth, including any
 * platform-specific attestation fields required for that workload type (for example, Kubernetes
 * service account token, OIDC identity token, or cloud instance attestation data). These fields are
 * evaluated as part of access policy matching for the credentials request.
 */
export type ClientWorkloadDetails1AembitEdgeCredentialsApi = {
  /** IP address of the requesting Client Workload */
  sourceIp?: string | null;
  /** AWS-specific attestation data for Client Workload identification */
  aws?: AwsDto;
  /** Azure-specific attestation data for Client Workload identification */
  azure?: AzureAttestationDto;
  /** GCP-specific attestation data for Client Workload identification */
  gcp?: GcpAttestationDto;
  /** Operating system environment information for Client Workload attestation */
  os?: OsDto;
  /** Kubernetes-specific attestation data for Kubernetes pod identification */
  k8S?: K8SDto;
  /** Host system information for Client Workload attestation */
  host?: HostDto;
  /** JWT-based identity token attestation for CI/CD platforms */
  github?: IdentityTokenAttestationDto;
  /** JWT-based identity token attestation for CI/CD platforms */
  terraform?: IdentityTokenAttestationDto;
  /** JWT-based identity token attestation for CI/CD platforms */
  gitlab?: IdentityTokenAttestationDto;
  /** JWT-based identity token attestation for CI/CD platforms */
  oidc?: IdentityTokenAttestationDto;
};

export const clientWorkloadDetails1AembitEdgeCredentialsApiSchema: Schema<ClientWorkloadDetails1AembitEdgeCredentialsApi> =
  s.object<ClientWorkloadDetails1AembitEdgeCredentialsApi>({
    sourceIp: s.optionalNullable(s.string()),
    aws: s.optional(s.lazy(() => awsDtoSchema)),
    azure: s.optional(s.lazy(() => azureAttestationDtoSchema)),
    gcp: s.optional(s.lazy(() => gcpAttestationDtoSchema)),
    os: s.optional(s.lazy(() => osDtoSchema)),
    k8S: s.optional(s.lazy(() => k8SDtoSchema)),
    host: s.optional(s.lazy(() => hostDtoSchema)),
    github: s.optional(s.lazy(() => identityTokenAttestationDtoSchema)),
    terraform: s.optional(s.lazy(() => identityTokenAttestationDtoSchema)),
    gitlab: s.optional(s.lazy(() => identityTokenAttestationDtoSchema)),
    oidc: s.optional(s.lazy(() => identityTokenAttestationDtoSchema)),
    _keysMap: {
      sourceIp: "sourceIP",
      k8S: "k8s",
    },
  });
