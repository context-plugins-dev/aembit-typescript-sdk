import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type GeoIpAccessConditionSubdivisionDto = {
  id?: number;
  name: string;
  alpha2Code?: string | null;
  subdivisionCode?: string | null;
  geoIpAccessConditionLocationId?: number;
};

const geoIpAccessConditionSubdivisionDtoProperties: s.Shape<GeoIpAccessConditionSubdivisionDto> = {
  id: s.optional(s.int()),
  name: s.string(),
  alpha2Code: s.optionalNullable(s.string()),
  subdivisionCode: s.optionalNullable(s.string()),
  geoIpAccessConditionLocationId: s.optional(s.int()),
  _keysMap: {
    geoIpAccessConditionLocationId: "geoIPAccessConditionLocationId",
  },
};

export const geoIpAccessConditionSubdivisionDtoInternalSchema: Schema<GeoIpAccessConditionSubdivisionDto> =
  s.object<GeoIpAccessConditionSubdivisionDto>(geoIpAccessConditionSubdivisionDtoProperties);

export const geoIpAccessConditionSubdivisionDtoSchema: Schema<GeoIpAccessConditionSubdivisionDto> =
  s.lazySchema(() =>
    s.object<GeoIpAccessConditionSubdivisionDto>({
      ...geoIpAccessConditionSubdivisionDtoProperties,
      name: s.string().check(s.minLength(1)),
    }),
  );
