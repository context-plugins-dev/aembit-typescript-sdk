import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type NetworkInterfacesDto = {
  /** Name of the network interface */
  name?: string | null;
  /** MAC address of the network interface */
  macAddress?: string | null;
  /** List of IPv4 addresses */
  ipv4Addresses?: string[] | null;
  /** List of IPv6 addresses */
  ipv6Addresses?: string[] | null;
};

export const networkInterfacesDtoSchema: Schema<NetworkInterfacesDto> = s.object<NetworkInterfacesDto>({
  name: s.optionalNullable(s.string()),
  macAddress: s.optionalNullable(s.string()),
  ipv4Addresses: s.optionalNullable(s.array(s.string())),
  ipv6Addresses: s.optionalNullable(s.array(s.string())),
});
