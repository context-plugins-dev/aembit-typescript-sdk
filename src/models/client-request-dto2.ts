import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { networkDtoInternalSchema, networkDtoSchema, type NetworkDto } from "./network-dto.js";

/** Client Request information for an individual Aembit Access Authorization Event */
export type ClientRequestDto2 = {
  version: string;
  network: NetworkDto;
};

const clientRequestDto2Properties: s.Shape<ClientRequestDto2> = {
  version: s.string(),
  network: networkDtoInternalSchema,
};

export const clientRequestDto2InternalSchema: Schema<ClientRequestDto2> =
  s.object<ClientRequestDto2>(clientRequestDto2Properties);

export const clientRequestDto2Schema: Schema<ClientRequestDto2> = s.lazySchema(() =>
  s.object<ClientRequestDto2>({
    ...clientRequestDto2Properties,
    version: s.string().check(s.minLength(1)),
    network: networkDtoSchema,
  }),
);
