import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Actor DTO of an Aembit Audit Log */
export type AuditActorDtoAuditLogDto = {
  /** The type of Audit Log actor (e.g. User, System, or Role) */
  type?: string | null;
  /** Fully qualified Audit Log Actor name */
  displayName?: string | null;
  userName?: string | null;
  email?: string | null;
  /**
   * Credential Provider ID that was used to generate the Role-based Access Token for this Audit Log
   * action
   */
  credentialProviderId?: string | null;
  /**
   * Access Policy ID that was used to generate the Role-based Access Token for this Audit Log
   * action
   */
  accessPolicyId?: string | null;
};

export const auditActorDtoAuditLogDtoSchema: Schema<AuditActorDtoAuditLogDto> =
  s.object<AuditActorDtoAuditLogDto>({
    type: s.optionalNullable(s.string()),
    displayName: s.optionalNullable(s.string()),
    userName: s.optionalNullable(s.string()),
    email: s.optionalNullable(s.string()),
    credentialProviderId: s.optionalNullable(s.string()),
    accessPolicyId: s.optionalNullable(s.string()),
  });
