import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { requestMetadaAembitDtoSchema, type RequestMetadaAembitDto } from "./request-metada-aembit-dto.js";
import { requestMetadaAwsDtoSchema, type RequestMetadaAwsDto } from "./request-metada-aws-dto.js";
import { requestMetadaAzureDtoSchema, type RequestMetadaAzureDto } from "./request-metada-azure-dto.js";
import { requestMetadaGcpDtoSchema, type RequestMetadaGcpDto } from "./request-metada-gcp-dto.js";
import { requestMetadaGithubDtoSchema, type RequestMetadaGithubDto } from "./request-metada-github-dto.js";
import { requestMetadaGitlabDtoSchema, type RequestMetadaGitlabDto } from "./request-metada-gitlab-dto.js";
import { requestMetadaHostDtoSchema, type RequestMetadaHostDto } from "./request-metada-host-dto.js";
import {
  requestMetadaKubernetesDtoSchema,
  type RequestMetadaKubernetesDto,
} from "./request-metada-kubernetes-dto.js";
import { requestMetadaNetworkDtoSchema, type RequestMetadaNetworkDto } from "./request-metada-network-dto.js";
import { requestMetadaOAuthDtoSchema, type RequestMetadaOAuthDto } from "./request-metada-oauth-dto.js";
import { requestMetadaProcessDtoSchema, type RequestMetadaProcessDto } from "./request-metada-process-dto.js";
import {
  requestMetadaTerraformDtoSchema,
  type RequestMetadaTerraformDto,
} from "./request-metada-terraform-dto.js";
import { requestMetadataOidcDtoSchema, type RequestMetadataOidcDto } from "./request-metadata-oidc-dto.js";

export type AuthorizationEventEnvironmentDataDto = {
  network?: RequestMetadaNetworkDto;
  host?: RequestMetadaHostDto;
  process?: RequestMetadaProcessDto;
  aembit?: RequestMetadaAembitDto;
  aws?: RequestMetadaAwsDto;
  gcp?: RequestMetadaGcpDto;
  azure?: RequestMetadaAzureDto;
  kubernetes?: RequestMetadaKubernetesDto;
  gitlab?: RequestMetadaGitlabDto;
  github?: RequestMetadaGithubDto;
  oidc?: RequestMetadataOidcDto;
  terraform?: RequestMetadaTerraformDto;
  oauth?: RequestMetadaOAuthDto;
};

export const authorizationEventEnvironmentDataDtoSchema: Schema<AuthorizationEventEnvironmentDataDto> =
  s.object<AuthorizationEventEnvironmentDataDto>({
    network: s.optional(s.lazy(() => requestMetadaNetworkDtoSchema)),
    host: s.optional(s.lazy(() => requestMetadaHostDtoSchema)),
    process: s.optional(s.lazy(() => requestMetadaProcessDtoSchema)),
    aembit: s.optional(s.lazy(() => requestMetadaAembitDtoSchema)),
    aws: s.optional(s.lazy(() => requestMetadaAwsDtoSchema)),
    gcp: s.optional(s.lazy(() => requestMetadaGcpDtoSchema)),
    azure: s.optional(s.lazy(() => requestMetadaAzureDtoSchema)),
    kubernetes: s.optional(s.lazy(() => requestMetadaKubernetesDtoSchema)),
    gitlab: s.optional(s.lazy(() => requestMetadaGitlabDtoSchema)),
    github: s.optional(s.lazy(() => requestMetadaGithubDtoSchema)),
    oidc: s.optional(s.lazy(() => requestMetadataOidcDtoSchema)),
    terraform: s.optional(s.lazy(() => requestMetadaTerraformDtoSchema)),
    oauth: s.optional(s.lazy(() => requestMetadaOAuthDtoSchema)),
  });
