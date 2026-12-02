import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagDtoInternalSchema, tagDtoSchema, type TagDto } from "./tag-dto.js";

/** Individual Routing */
export type RoutingDto = {
  externalId?: string;
  /** Name of the Entity */
  name: string;
  /** Description of the Entity */
  description?: string | null;
  /** True/False value that determines if this entity is Active or Disabled */
  isActive: boolean;
  tags?: TagDto[] | null;
  createdAt?: Date;
  modifiedAt?: Date | null;
  createdBy?: string | null;
  modifiedBy?: string | null;
  /** ID of the Resource Set related to routing */
  resourceSetId: string;
  /** URL of the proxy. The format is http(s)://server:port */
  proxyUrl: string;
};

const routingDtoProperties: s.Shape<RoutingDto> = {
  externalId: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  isActive: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagDtoInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  modifiedAt: s.optionalNullable(s.dateTime()),
  createdBy: s.optionalNullable(s.string()),
  modifiedBy: s.optionalNullable(s.string()),
  resourceSetId: s.string(),
  proxyUrl: s.string(),
};

export const routingDtoInternalSchema: Schema<RoutingDto> = s.object<RoutingDto>(routingDtoProperties);

export const routingDtoSchema: Schema<RoutingDto> = s.lazySchema(() =>
  s.object<RoutingDto>({
    ...routingDtoProperties,
    name: s.string().check(s.minLength(1), s.maxLength(128)),
    tags: s.optionalNullable(s.array(s.lazy(() => tagDtoSchema))),
    proxyUrl: s.string().check(s.minLength(1), s.maxLength(255)),
  }),
);
