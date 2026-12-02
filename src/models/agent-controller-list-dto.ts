import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  agentControllerDtoInternalSchema,
  agentControllerDtoSchema,
  type AgentControllerDto,
} from "./agent-controller-dto.js";

/** Page of Agent Controllers for Agent Proxy management */
export type AgentControllerListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP StatusCode for the current result */
  statusCode?: number;
  /** Total number of AgentControllers available */
  recordsTotal?: number;
  /** Page of AgentControllers for this request */
  agentControllers?: AgentControllerDto[] | null;
};

const agentControllerListDtoProperties: s.Shape<AgentControllerListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  agentControllers: s.optionalNullable(s.array(s.lazy(() => agentControllerDtoInternalSchema))),
};

export const agentControllerListDtoInternalSchema: Schema<AgentControllerListDto> =
  s.object<AgentControllerListDto>(agentControllerListDtoProperties);

export const agentControllerListDtoSchema: Schema<AgentControllerListDto> = s.lazySchema(() =>
  s.object<AgentControllerListDto>({
    ...agentControllerListDtoProperties,
    agentControllers: s.optionalNullable(s.array(s.lazy(() => agentControllerDtoSchema))),
  }),
);
