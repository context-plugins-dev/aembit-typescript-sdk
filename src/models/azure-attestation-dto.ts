import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  azureAttestedDocumentDtoSchema,
  type AzureAttestedDocumentDto,
} from "./azure-attested-document-dto.js";

/** Azure-specific attestation data for Client Workload identification */
export type AzureAttestationDto = {
  /** Azure Instance Metadata Service (IMDS) Attested Data document. */
  attestedDocument?: AzureAttestedDocumentDto;
};

export const azureAttestationDtoSchema: Schema<AzureAttestationDto> = s.object<AzureAttestationDto>({
  attestedDocument: s.optional(s.lazy(() => azureAttestedDocumentDtoSchema)),
});
