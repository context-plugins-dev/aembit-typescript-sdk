import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  authorizationEventAtttestationResultDtoSchema,
  type AuthorizationEventAtttestationResultDto,
} from "./authorization-event-atttestation-result-dto.js";
import {
  authorizationEventCpResultDto2Schema,
  type AuthorizationEventCpResultDto2,
} from "./authorization-event-cp-result-dto2.js";
import {
  authorizationEventDataMetaDto2Schema,
  type AuthorizationEventDataMetaDto2,
} from "./authorization-event-data-meta-dto2.js";
import {
  authorizationEventEntityResultDtoSchema,
  type AuthorizationEventEntityResultDto,
} from "./authorization-event-entity-result-dto.js";
import {
  authorizationEventEntityResultDto2Schema,
  type AuthorizationEventEntityResultDto2,
} from "./authorization-event-entity-result-dto2.js";
import {
  authorizationEventEntityResultDto4Schema,
  type AuthorizationEventEntityResultDto4,
} from "./authorization-event-entity-result-dto4.js";
import {
  authorizationEventEntityResultDto7Schema,
  type AuthorizationEventEntityResultDto7,
} from "./authorization-event-entity-result-dto7.js";
import {
  authorizationEventEnvironmentDataDtoSchema,
  type AuthorizationEventEnvironmentDataDto,
} from "./authorization-event-environment-data-dto.js";
import {
  authorizationEventOutcomeDto2Schema,
  type AuthorizationEventOutcomeDto2,
} from "./authorization-event-outcome-dto2.js";
import {
  clientRequestDto2InternalSchema,
  clientRequestDto2Schema,
  type ClientRequestDto2,
} from "./client-request-dto2.js";

/** An individual Aembit Access Authorization Event */
export type AuthorizationEventDto = {
  authorizationChain?: string[] | null;
  /** Metadata for an individual Aembit Access Authorization Event */
  meta?: AuthorizationEventDataMetaDto2;
  /** Outcome information for an individual Aembit Access Authorization Event */
  outcome?: AuthorizationEventOutcomeDto2;
  /** Client Request information for an individual Aembit Access Authorization Event */
  clientRequest?: ClientRequestDto2;
  environment?: AuthorizationEventEnvironmentDataDto;
  /** Client Workload information for an individual Aembit Access Authorization Event */
  clientWorkload?: AuthorizationEventEntityResultDto7;
  /** Client Workload information for an individual Aembit Access Authorization Event */
  clientWorkloads?: AuthorizationEventEntityResultDto[] | null;
  /** Server Workload information for an individual Aembit Access Authorization Event */
  serverWorkload?: AuthorizationEventEntityResultDto2;
  /** Server Workload information for an individual Aembit Access Authorization Event */
  serverWorkloads?: AuthorizationEventEntityResultDto[] | null;
  /** Access Policy information for an individual Aembit Access Authorization Event */
  accessPolicy?: AuthorizationEventEntityResultDto4;
  /** Access Policy information for an individual Aembit Access Authorization Event */
  accessPolicies?: AuthorizationEventEntityResultDto[] | null;
  /** Trust Provider information for an individual Aembit Access Authorization Event */
  trustProviders?: AuthorizationEventAtttestationResultDto[] | null;
  /** Access Condition information for an individual Aembit Access Authorization Event */
  accessConditions?: AuthorizationEventAtttestationResultDto[] | null;
  /** Content Security information for an individual Aembit Access Authorization Event */
  contentSecurity?: AuthorizationEventAtttestationResultDto[] | null;
  /** Credential Provider information for an individual Aembit Access Authorization Event */
  credentialProvider?: AuthorizationEventCpResultDto2;
  /** User information of the Aembit Access Authorization Event */
  user?: string | null;
};

const authorizationEventDtoProperties: s.Shape<AuthorizationEventDto> = {
  authorizationChain: s.optionalNullable(s.array(s.string())),
  meta: s.optional(s.lazy(() => authorizationEventDataMetaDto2Schema)),
  outcome: s.optional(s.lazy(() => authorizationEventOutcomeDto2Schema)),
  clientRequest: s.optional(s.lazy(() => clientRequestDto2InternalSchema)),
  environment: s.optional(s.lazy(() => authorizationEventEnvironmentDataDtoSchema)),
  clientWorkload: s.optional(s.lazy(() => authorizationEventEntityResultDto7Schema)),
  clientWorkloads: s.optionalNullable(s.array(s.lazy(() => authorizationEventEntityResultDtoSchema))),
  serverWorkload: s.optional(s.lazy(() => authorizationEventEntityResultDto2Schema)),
  serverWorkloads: s.optionalNullable(s.array(s.lazy(() => authorizationEventEntityResultDtoSchema))),
  accessPolicy: s.optional(s.lazy(() => authorizationEventEntityResultDto4Schema)),
  accessPolicies: s.optionalNullable(s.array(s.lazy(() => authorizationEventEntityResultDtoSchema))),
  trustProviders: s.optionalNullable(s.array(s.lazy(() => authorizationEventAtttestationResultDtoSchema))),
  accessConditions: s.optionalNullable(s.array(s.lazy(() => authorizationEventAtttestationResultDtoSchema))),
  contentSecurity: s.optionalNullable(s.array(s.lazy(() => authorizationEventAtttestationResultDtoSchema))),
  credentialProvider: s.optional(s.lazy(() => authorizationEventCpResultDto2Schema)),
  user: s.optionalNullable(s.string()),
};

export const authorizationEventDtoInternalSchema: Schema<AuthorizationEventDto> =
  s.object<AuthorizationEventDto>(authorizationEventDtoProperties);

export const authorizationEventDtoSchema: Schema<AuthorizationEventDto> = s.lazySchema(() =>
  s.object<AuthorizationEventDto>({
    ...authorizationEventDtoProperties,
    clientRequest: s.optional(s.lazy(() => clientRequestDto2Schema)),
  }),
);
