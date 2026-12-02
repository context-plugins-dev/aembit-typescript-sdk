import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { networkInterfacesDtoSchema, type NetworkInterfacesDto } from "./network-interfaces-dto.js";
import { processDtoSchema, type ProcessDto } from "./process-dto.js";
import { sensorsDtoSchema, type SensorsDto } from "./sensors-dto.js";

/** Host system information for Client Workload attestation */
export type HostDto = {
  /** Client Workload hostname */
  hostname?: string | null;
  /** Domain name of the Client Workload host */
  domainName?: string | null;
  /** Process information for Client Workload identification */
  process?: ProcessDto;
  /** Security sensor data for enhanced Client Workload attestation */
  sensors?: SensorsDto;
  /** Hardware serial number of the Client Workload system */
  systemSerialNumber?: string | null;
  networkInterfaces?: NetworkInterfacesDto[] | null;
};

export const hostDtoSchema: Schema<HostDto> = s.object<HostDto>({
  hostname: s.optionalNullable(s.string()),
  domainName: s.optionalNullable(s.string()),
  process: s.optional(s.lazy(() => processDtoSchema)),
  sensors: s.optional(s.lazy(() => sensorsDtoSchema)),
  systemSerialNumber: s.optionalNullable(s.string()),
  networkInterfaces: s.optionalNullable(s.array(s.lazy(() => networkInterfacesDtoSchema))),
});
