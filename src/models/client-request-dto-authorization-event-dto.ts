import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { networkDtoInternalSchema, networkDtoSchema, type NetworkDto } from "./network-dto.js";

/** Client Request information for an individual Aembit Access Authorization Event */
export type ClientRequestDtoAuthorizationEventDto = {
  version: string;
  network: NetworkDto;
};

const clientRequestDtoAuthorizationEventDtoProperties: s.Shape<ClientRequestDtoAuthorizationEventDto> = {
  version: s.string(),
  network: networkDtoInternalSchema,
};

export const clientRequestDtoAuthorizationEventDtoInternalSchema: Schema<ClientRequestDtoAuthorizationEventDto> =
  s.object<ClientRequestDtoAuthorizationEventDto>(clientRequestDtoAuthorizationEventDtoProperties);

export const clientRequestDtoAuthorizationEventDtoSchema: Schema<ClientRequestDtoAuthorizationEventDto> =
  s.lazySchema(() =>
    s.object<ClientRequestDtoAuthorizationEventDto>({
      ...clientRequestDtoAuthorizationEventDtoProperties,
      version: s.string().check(s.minLength(1)),
      network: networkDtoSchema,
    }),
  );
