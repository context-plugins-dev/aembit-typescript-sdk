import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  stringStringKeyValuePairSchema,
  type StringStringKeyValuePair,
} from "./string-string-key-value-pair.js";
import {
  workloadServiceAuthenticationDto2InternalSchema,
  workloadServiceAuthenticationDto2Schema,
  type WorkloadServiceAuthenticationDto2,
} from "./workload-service-authentication-dto2.js";

/** Service Endpoint of the Server Workload */
export type WorkloadServiceEndpointDto2 = {
  /** External ID of the Service Endpoint */
  externalId?: string | null;
  /** ID of the Service Endpoint */
  id?: number;
  /** Hostname or IP Address */
  host: string;
  /** Application Protocol */
  appProtocol: string;
  /** Transport Protocol (e.g. TCP) */
  transportProtocol: string;
  /** The target port as specified by the Client Workload */
  requestedPort: number;
  /** The TLS encryption configuration of the Client Workload */
  requestedTls: boolean;
  /** The target port to which the Agent/Proxy will communicate */
  port: number;
  /** The TLS encryption configuration which will be used by the Agent/Proxy */
  tls: boolean;
  /** Authentication configuration */
  workloadServiceAuthentication?: WorkloadServiceAuthenticationDto2;
  /** TLS Verification configuration for the Agent/Proxy to Server Workload connection */
  tlsVerification: string;
  /** URL Path configuration for the Client Workload to Server Workload request */
  urlPath?: string | null;
  /** Static HTTP Headers to include for transmission to the Server Workload */
  httpHeaders?: StringStringKeyValuePair[] | null;
};

const workloadServiceEndpointDto2Properties: s.Shape<WorkloadServiceEndpointDto2> = {
  externalId: s.optionalNullable(s.string()),
  id: s.optional(s.int()),
  host: s.string(),
  appProtocol: s.string(),
  transportProtocol: s.string(),
  requestedPort: s.int(),
  requestedTls: s.boolean(),
  port: s.int(),
  tls: s.boolean(),
  workloadServiceAuthentication: s.optional(s.lazy(() => workloadServiceAuthenticationDto2InternalSchema)),
  tlsVerification: s.string(),
  urlPath: s.optionalNullable(s.string()),
  httpHeaders: s.optionalNullable(s.array(s.lazy(() => stringStringKeyValuePairSchema))),
};

export const workloadServiceEndpointDto2InternalSchema: Schema<WorkloadServiceEndpointDto2> =
  s.object<WorkloadServiceEndpointDto2>(workloadServiceEndpointDto2Properties);

export const workloadServiceEndpointDto2Schema: Schema<WorkloadServiceEndpointDto2> = s.lazySchema(() =>
  s.object<WorkloadServiceEndpointDto2>({
    ...workloadServiceEndpointDto2Properties,
    host: s.string().check(s.minLength(1)),
    appProtocol: s.string().check(s.minLength(1)),
    transportProtocol: s.string().check(s.minLength(0), s.maxLength(3)),
    requestedPort: s.int().check(s.gte(1), s.lte(65535)),
    port: s.int().check(s.gte(1), s.lte(65535)),
    workloadServiceAuthentication: s.optional(s.lazy(() => workloadServiceAuthenticationDto2Schema)),
    tlsVerification: s.string().check(s.minLength(1)),
  }),
);
