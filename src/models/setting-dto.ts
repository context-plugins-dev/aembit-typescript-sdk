import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type SettingDto = {
  name: string;
  value: string;
};

const settingDtoProperties: s.Shape<SettingDto> = {
  name: s.string(),
  value: s.string(),
};

export const settingDtoInternalSchema: Schema<SettingDto> = s.object<SettingDto>(settingDtoProperties);

export const settingDtoSchema: Schema<SettingDto> = s.lazySchema(() =>
  s.object<SettingDto>({
    ...settingDtoProperties,
    name: s.string().check(s.minLength(1)),
    value: s.string().check(s.minLength(1)),
  }),
);
