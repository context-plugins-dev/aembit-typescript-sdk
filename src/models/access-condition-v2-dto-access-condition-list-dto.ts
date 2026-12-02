import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  accessConditionInternalSchema,
  accessConditionSchema,
  type AccessCondition,
} from "./unions/access-condition.js";

/** Page of Access Conditions */
export type AccessConditionV2DtoAccessConditionListDto = {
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
  accessConditions?: AccessCondition[] | null;
};

const accessConditionV2DtoAccessConditionListDtoProperties: s.Shape<AccessConditionV2DtoAccessConditionListDto> =
  {
    page: s.optional(s.int()),
    perPage: s.optional(s.int()),
    order: s.optionalNullable(s.string()),
    statusCode: s.optional(s.int()),
    recordsTotal: s.optional(s.int()),
    accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionInternalSchema))),
  };

export const accessConditionV2DtoAccessConditionListDtoInternalSchema: Schema<AccessConditionV2DtoAccessConditionListDto> =
  s.object<AccessConditionV2DtoAccessConditionListDto>(accessConditionV2DtoAccessConditionListDtoProperties);

export const accessConditionV2DtoAccessConditionListDtoSchema: Schema<AccessConditionV2DtoAccessConditionListDto> =
  s.lazySchema(() =>
    s.object<AccessConditionV2DtoAccessConditionListDto>({
      ...accessConditionV2DtoAccessConditionListDtoProperties,
      accessConditions: s.optionalNullable(s.array(s.lazy(() => accessConditionSchema))),
    }),
  );
