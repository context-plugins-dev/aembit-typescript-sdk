import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  geoIpAccessConditionSubdivisionDtoInternalSchema,
  geoIpAccessConditionSubdivisionDtoSchema,
  type GeoIpAccessConditionSubdivisionDto,
} from "./geo-ip-access-condition-subdivision-dto.js";

export type GeoIpAccessConditionLocationDto = {
  id?: number;
  shortName: string;
  alpha2Code?: string | null;
  subdivisions?: GeoIpAccessConditionSubdivisionDto[] | null;
  geoIpAccessConditionId?: number;
};

const geoIpAccessConditionLocationDtoProperties: s.Shape<GeoIpAccessConditionLocationDto> = {
  id: s.optional(s.int()),
  shortName: s.string(),
  alpha2Code: s.optionalNullable(s.string()),
  subdivisions: s.optionalNullable(s.array(s.lazy(() => geoIpAccessConditionSubdivisionDtoInternalSchema))),
  geoIpAccessConditionId: s.optional(s.int()),
  _keysMap: {
    geoIpAccessConditionId: "geoIPAccessConditionId",
  },
};

export const geoIpAccessConditionLocationDtoInternalSchema: Schema<GeoIpAccessConditionLocationDto> =
  s.object<GeoIpAccessConditionLocationDto>(geoIpAccessConditionLocationDtoProperties);

export const geoIpAccessConditionLocationDtoSchema: Schema<GeoIpAccessConditionLocationDto> = s.lazySchema(
  () =>
    s.object<GeoIpAccessConditionLocationDto>({
      ...geoIpAccessConditionLocationDtoProperties,
      shortName: s.string().check(s.minLength(1)),
      subdivisions: s.optionalNullable(s.array(s.lazy(() => geoIpAccessConditionSubdivisionDtoSchema))),
    }),
);
