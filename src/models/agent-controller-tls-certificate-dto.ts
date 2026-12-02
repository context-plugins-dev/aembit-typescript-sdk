import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Agent Controller TLS Certificate information */
export type AgentControllerTlsCertificateDto = {
  /** Subject of the Certificate */
  subject: string;
  /** Serial Number of the Certificate */
  serialNumber: string;
  /** Thumbprint of the Certificate */
  thumbprint: string;
  /** Creation Timestamp of the Certificate */
  notBefore: Date;
  /** Expiration Timestamp of the Certificate */
  notAfter: Date;
  /** Last reported Hostname for the Agent Controller */
  hostName: string;
  /** Creation Timestamp for this Agent Controller TLS Certificate */
  createdAt: Date;
  /** True if the Agent Controller TLS Certificate is managed by Aembit */
  isManagedByAembit?: boolean;
};

const agentControllerTlsCertificateDtoProperties: s.Shape<AgentControllerTlsCertificateDto> = {
  subject: s.string(),
  serialNumber: s.string(),
  thumbprint: s.string(),
  notBefore: s.dateTime(),
  notAfter: s.dateTime(),
  hostName: s.string(),
  createdAt: s.dateTime(),
  isManagedByAembit: s.optional(s.boolean()),
};

export const agentControllerTlsCertificateDtoInternalSchema: Schema<AgentControllerTlsCertificateDto> =
  s.object<AgentControllerTlsCertificateDto>(agentControllerTlsCertificateDtoProperties);

export const agentControllerTlsCertificateDtoSchema: Schema<AgentControllerTlsCertificateDto> = s.lazySchema(
  () =>
    s.object<AgentControllerTlsCertificateDto>({
      ...agentControllerTlsCertificateDtoProperties,
      serialNumber: s.string().check(s.minLength(1)),
      thumbprint: s.string().check(s.minLength(1)),
      hostName: s.string().check(s.minLength(1)),
    }),
);
