import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { networkDtoInternalSchema, networkDtoSchema, type NetworkDto } from "./network-dto.js";

export type ClientRequestDto = {
  version: string;
  network: NetworkDto;
};

const clientRequestDtoProperties: s.Shape<ClientRequestDto> = {
  version: s.string(),
  network: networkDtoInternalSchema,
};

export const clientRequestDtoInternalSchema: Schema<ClientRequestDto> =
  s.object<ClientRequestDto>(clientRequestDtoProperties);

export const clientRequestDtoSchema: Schema<ClientRequestDto> = s.lazySchema(() =>
  s.object<ClientRequestDto>({
    ...clientRequestDtoProperties,
    version: s.string().check(s.minLength(1)),
    network: networkDtoSchema,
  }),
);
