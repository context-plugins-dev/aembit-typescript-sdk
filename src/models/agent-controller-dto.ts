import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  agentControllerTagDtoInternalSchema,
  agentControllerTagDtoSchema,
  type AgentControllerTagDto,
} from "./agent-controller-tag-dto.js";
import {
  agentControllerTlsCertificateDtoInternalSchema,
  agentControllerTlsCertificateDtoSchema,
  type AgentControllerTlsCertificateDto,
} from "./agent-controller-tls-certificate-dto.js";
import {
  trustProviderDtoAgentControllerDtoInternalSchema,
  trustProviderDtoAgentControllerDtoSchema,
  type TrustProviderDtoAgentControllerDto,
} from "./trust-provider-dto-agent-controller-dto.js";

/** DTO of an individual Agent Controller for Agent Proxy management */
export type AgentControllerDto = {
  /** ID of the Agent Controller */
  id?: number;
  /** ID of the Agent Controller */
  externalId?: string;
  /** Agent Controller creation Timestamp */
  createdAt?: string;
  /** Last reported software version of the Agent Controller */
  version?: string | null;
  /** Active status of the Agent Controller */
  isActive?: boolean;
  /** Name of the Agent Controller */
  name: string;
  /** Description of the Agent Controller */
  description?: string | null;
  /** Tags assigned to the Agent Controller */
  tags?: AgentControllerTagDto[] | null;
  /** TLS Certificates associated with the Agent Controller */
  tlsCertificates?: AgentControllerTlsCertificateDto[] | null;
  /** Trust Provider ID of the Agent Controller used for attested authentication */
  trustProviderId?: string | null;
  /** Trust Provider of the Agent Controller used for attested authentication */
  trustProvider?: TrustProviderDtoAgentControllerDto;
  /** Agent Controller modification Timestamp */
  modifiedAt?: string;
  /** Recently reported Agent Controller Health Status */
  isHealthy?: boolean;
  /** Last Reported Agent Controller Uptime (in seconds) */
  lastReportedUptime?: number;
  /** Last Reported Agent Controller Health Time */
  lastReportedHealthTime?: string | null;
  /** Allowed TLS Hostname for Aembit Managed TLS */
  allowedTlsHostname?: string | null;
};

const agentControllerDtoProperties: s.Shape<AgentControllerDto> = {
  id: s.optional(s.int()),
  externalId: s.optional(s.string()),
  createdAt: s.optional(s.dateOnly()),
  version: s.optionalNullable(s.string()),
  isActive: s.optional(s.boolean()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  tags: s.optionalNullable(s.array(s.lazy(() => agentControllerTagDtoInternalSchema))),
  tlsCertificates: s.optionalNullable(s.array(s.lazy(() => agentControllerTlsCertificateDtoInternalSchema))),
  trustProviderId: s.optionalNullable(s.string()),
  trustProvider: s.optional(s.lazy(() => trustProviderDtoAgentControllerDtoInternalSchema)),
  modifiedAt: s.optional(s.dateOnly()),
  isHealthy: s.optional(s.boolean()),
  lastReportedUptime: s.optional(s.int()),
  lastReportedHealthTime: s.optionalNullable(s.dateOnly()),
  allowedTlsHostname: s.optionalNullable(s.string()),
};

export const agentControllerDtoInternalSchema: Schema<AgentControllerDto> = s.object<AgentControllerDto>(
  agentControllerDtoProperties,
);

export const agentControllerDtoSchema: Schema<AgentControllerDto> = s.lazySchema(() =>
  s.object<AgentControllerDto>({
    ...agentControllerDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => agentControllerTagDtoSchema))),
    tlsCertificates: s.optionalNullable(s.array(s.lazy(() => agentControllerTlsCertificateDtoSchema))),
    trustProvider: s.optional(s.lazy(() => trustProviderDtoAgentControllerDtoSchema)),
    allowedTlsHostname: s.optionalNullable(s.string().check(s.maxLength(256))),
  }),
);
