import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  standaloneCertificateResponseDtoInternalSchema,
  standaloneCertificateResponseDtoSchema,
  type StandaloneCertificateResponseDto,
} from "./standalone-certificate-response-dto.js";

export type StandaloneCertificateResponseDtoListDto = {
  /** Current page number of entities */
  page?: number;
  /** Number of entities requested for the current page */
  perPage?: number;
  /** Ordering criteria used for the current page */
  order?: string | null;
  /** HTTP StatusCode for the current result */
  statusCode?: number;
  /** Total number of entities available */
  recordsTotal?: number;
  /** Page of entities for this request */
  entities?: StandaloneCertificateResponseDto[] | null;
};

const standaloneCertificateResponseDtoListDtoProperties: s.Shape<StandaloneCertificateResponseDtoListDto> = {
  page: s.optional(s.int()),
  perPage: s.optional(s.int()),
  order: s.optionalNullable(s.string()),
  statusCode: s.optional(s.int()),
  recordsTotal: s.optional(s.int()),
  entities: s.optionalNullable(s.array(s.lazy(() => standaloneCertificateResponseDtoInternalSchema))),
};

export const standaloneCertificateResponseDtoListDtoInternalSchema: Schema<StandaloneCertificateResponseDtoListDto> =
  s.object<StandaloneCertificateResponseDtoListDto>(standaloneCertificateResponseDtoListDtoProperties);

export const standaloneCertificateResponseDtoListDtoSchema: Schema<StandaloneCertificateResponseDtoListDto> =
  s.lazySchema(() =>
    s.object<StandaloneCertificateResponseDtoListDto>({
      ...standaloneCertificateResponseDtoListDtoProperties,
      entities: s.optionalNullable(s.array(s.lazy(() => standaloneCertificateResponseDtoSchema))),
    }),
  );
