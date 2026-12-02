import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** DTO of an individual Agent Controller Device Code */
export type AgentControllerDeviceCodeDto = {
  /** One time use OAuth 2 Device Code for use during AgentController deployment and registration */
  deviceCode?: string | null;
};

export const agentControllerDeviceCodeDtoSchema: Schema<AgentControllerDeviceCodeDto> =
  s.object<AgentControllerDeviceCodeDto>({
    deviceCode: s.optionalNullable(s.string()),
    _keysMap: {
      deviceCode: "device_code",
    },
  });
