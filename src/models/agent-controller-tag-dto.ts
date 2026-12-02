import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Agent Controller Tag key and value */
export type AgentControllerTagDto = {
  /** Key for the Agent Controller Tag */
  key: string;
  /** Value for the Agent Controller Tag */
  value: string;
};

const agentControllerTagDtoProperties: s.Shape<AgentControllerTagDto> = {
  key: s.string(),
  value: s.string(),
};

export const agentControllerTagDtoInternalSchema: Schema<AgentControllerTagDto> =
  s.object<AgentControllerTagDto>(agentControllerTagDtoProperties);

export const agentControllerTagDtoSchema: Schema<AgentControllerTagDto> = s.lazySchema(() =>
  s.object<AgentControllerTagDto>({
    ...agentControllerTagDtoProperties,
    key: s.string().check(s.minLength(1)),
    value: s.string().check(s.minLength(1)),
  }),
);
