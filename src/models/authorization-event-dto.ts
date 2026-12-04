import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  authorizationEventAtttestationResultDtoSchema,
  type AuthorizationEventAtttestationResultDto,
} from "./authorization-event-atttestation-result-dto.js";
import {
  authorizationEventCpResultDtoAuthorizationEventDtoSchema,
  type AuthorizationEventCpResultDtoAuthorizationEventDto,
} from "./authorization-event-cp-result-dto-authorization-event-dto.js";
import {
  authorizationEventDataMetaDtoAuthorizationEventDtoSchema,
  type AuthorizationEventDataMetaDtoAuthorizationEventDto,
} from "./authorization-event-data-meta-dto-authorization-event-dto.js";
import {
  authorizationEventEntityResultDtoAuthorizationEventDtoVariantMuztegSchema,
  type AuthorizationEventEntityResultDtoAuthorizationEventDtoVariantMuzteg,
} from "./authorization-event-entity-result-dto-authorization-event-dto-variant-muzteg.js";
import {
  authorizationEventEntityResultDtoAuthorizationEventDtoVariantPswnjvSchema,
  type AuthorizationEventEntityResultDtoAuthorizationEventDtoVariantPswnjv,
} from "./authorization-event-entity-result-dto-authorization-event-dto-variant-pswnjv.js";
import {
  authorizationEventEntityResultDtoAuthorizationEventDtoSchema,
  type AuthorizationEventEntityResultDtoAuthorizationEventDto,
} from "./authorization-event-entity-result-dto-authorization-event-dto.js";
import {
  authorizationEventEntityResultDtoSchema,
  type AuthorizationEventEntityResultDto,
} from "./authorization-event-entity-result-dto.js";
import {
  authorizationEventEnvironmentDataDtoSchema,
  type AuthorizationEventEnvironmentDataDto,
} from "./authorization-event-environment-data-dto.js";
import {
  authorizationEventOutcomeDtoAuthorizationEventDtoSchema,
  type AuthorizationEventOutcomeDtoAuthorizationEventDto,
} from "./authorization-event-outcome-dto-authorization-event-dto.js";
import {
  clientRequestDtoAuthorizationEventDtoInternalSchema,
  clientRequestDtoAuthorizationEventDtoSchema,
  type ClientRequestDtoAuthorizationEventDto,
} from "./client-request-dto-authorization-event-dto.js";

/** An individual Aembit Access Authorization Event */
export type AuthorizationEventDto = {
  authorizationChain?: string[] | null;
  /** Metadata for an individual Aembit Access Authorization Event */
  meta?: AuthorizationEventDataMetaDtoAuthorizationEventDto;
  /** Outcome information for an individual Aembit Access Authorization Event */
  outcome?: AuthorizationEventOutcomeDtoAuthorizationEventDto;
  /** Client Request information for an individual Aembit Access Authorization Event */
  clientRequest?: ClientRequestDtoAuthorizationEventDto;
  environment?: AuthorizationEventEnvironmentDataDto;
  /** Client Workload information for an individual Aembit Access Authorization Event */
  clientWorkload?: AuthorizationEventEntityResultDtoAuthorizationEventDtoVariantPswnjv;
  /** Client Workload information for an individual Aembit Access Authorization Event */
  clientWorkloads?: AuthorizationEventEntityResultDto[] | null;
  /** Server Workload information for an individual Aembit Access Authorization Event */
  serverWorkload?: AuthorizationEventEntityResultDtoAuthorizationEventDto;
  /** Server Workload information for an individual Aembit Access Authorization Event */
  serverWorkloads?: AuthorizationEventEntityResultDto[] | null;
  /** Access Policy information for an individual Aembit Access Authorization Event */
  accessPolicy?: AuthorizationEventEntityResultDtoAuthorizationEventDtoVariantMuzteg;
  /** Access Policy information for an individual Aembit Access Authorization Event */
  accessPolicies?: AuthorizationEventEntityResultDto[] | null;
  /** Trust Provider information for an individual Aembit Access Authorization Event */
  trustProviders?: AuthorizationEventAtttestationResultDto[] | null;
  /** Access Condition information for an individual Aembit Access Authorization Event */
  accessConditions?: AuthorizationEventAtttestationResultDto[] | null;
  /** Content Security information for an individual Aembit Access Authorization Event */
  contentSecurity?: AuthorizationEventAtttestationResultDto[] | null;
  /** Credential Provider information for an individual Aembit Access Authorization Event */
  credentialProvider?: AuthorizationEventCpResultDtoAuthorizationEventDto;
  /** User information of the Aembit Access Authorization Event */
  user?: string | null;
};

const authorizationEventDtoProperties: s.Shape<AuthorizationEventDto> = {
  authorizationChain: s.optionalNullable(s.array(s.string())),
  meta: s.optional(s.lazy(() => authorizationEventDataMetaDtoAuthorizationEventDtoSchema)),
  outcome: s.optional(s.lazy(() => authorizationEventOutcomeDtoAuthorizationEventDtoSchema)),
  clientRequest: s.optional(s.lazy(() => clientRequestDtoAuthorizationEventDtoInternalSchema)),
  environment: s.optional(s.lazy(() => authorizationEventEnvironmentDataDtoSchema)),
  clientWorkload: s.optional(
    s.lazy(() => authorizationEventEntityResultDtoAuthorizationEventDtoVariantPswnjvSchema),
  ),
  clientWorkloads: s.optionalNullable(s.array(s.lazy(() => authorizationEventEntityResultDtoSchema))),
  serverWorkload: s.optional(s.lazy(() => authorizationEventEntityResultDtoAuthorizationEventDtoSchema)),
  serverWorkloads: s.optionalNullable(s.array(s.lazy(() => authorizationEventEntityResultDtoSchema))),
  accessPolicy: s.optional(
    s.lazy(() => authorizationEventEntityResultDtoAuthorizationEventDtoVariantMuztegSchema),
  ),
  accessPolicies: s.optionalNullable(s.array(s.lazy(() => authorizationEventEntityResultDtoSchema))),
  trustProviders: s.optionalNullable(s.array(s.lazy(() => authorizationEventAtttestationResultDtoSchema))),
  accessConditions: s.optionalNullable(s.array(s.lazy(() => authorizationEventAtttestationResultDtoSchema))),
  contentSecurity: s.optionalNullable(s.array(s.lazy(() => authorizationEventAtttestationResultDtoSchema))),
  credentialProvider: s.optional(s.lazy(() => authorizationEventCpResultDtoAuthorizationEventDtoSchema)),
  user: s.optionalNullable(s.string()),
};

export const authorizationEventDtoInternalSchema: Schema<AuthorizationEventDto> =
  s.object<AuthorizationEventDto>(authorizationEventDtoProperties);

export const authorizationEventDtoSchema: Schema<AuthorizationEventDto> = s.lazySchema(() =>
  s.object<AuthorizationEventDto>({
    ...authorizationEventDtoProperties,
    clientRequest: s.optional(s.lazy(() => clientRequestDtoAuthorizationEventDtoSchema)),
  }),
);
