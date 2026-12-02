import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  accessConditionDtoInternalSchema,
  accessConditionDtoSchema,
  type AccessConditionDto,
} from "./access-condition-dto.js";

/** Page of Access Conditions */
export type AccessConditionDtoAccessConditionListDto = {
  /** Page of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP Status Code of the response */
  statusCode?: number;
  /** Total number of Access Conditions */
  recordsTotal?: number;
  /** Page of Access Conditions */
  accessConditions?: AccessConditionDto[] | null;
};

const accessConditionDtoAccessConditionListDtoProperties: s.Shape<AccessConditionDtoAccessConditionListDto> =
  {
    page: s.optional(s.int()),
    perPage: s.optional(s.int()),
    order: s.optionalNullable(s.string()),
    statusCode: s.optional(s.int()),
    recordsTotal: s.optional(s.int()),
    accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionDtoInternalSchema))),
  };

export const accessConditionDtoAccessConditionListDtoInternalSchema: Schema<AccessConditionDtoAccessConditionListDto> =
  s.object<AccessConditionDtoAccessConditionListDto>(accessConditionDtoAccessConditionListDtoProperties);

export const accessConditionDtoAccessConditionListDtoSchema: Schema<AccessConditionDtoAccessConditionListDto> =
  s.lazySchema(() =>
    s.object<AccessConditionDtoAccessConditionListDto>({
      ...accessConditionDtoAccessConditionListDtoProperties,
      accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionDtoSchema))),
    }),
  );
