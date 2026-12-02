import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Azure Instance Metadata Service (IMDS) Attested Data document. */
export type AzureAttestedDocumentDto = {
  /** The encoding of the IMDS document. */
  encoding?: string | null;
  /** The Base64-encoded signature (PKCS7 container) returned by the Azure IMDS 'document' field. */
  signature?: string | null;
  /** The cryptographic nonce passed to the IMDS endpoint. */
  nonce?: string | null;
};

export const azureAttestedDocumentDtoSchema: Schema<AzureAttestedDocumentDto> =
  s.object<AzureAttestedDocumentDto>({
    encoding: s.optionalNullable(s.string()),
    signature: s.optionalNullable(s.string()),
    nonce: s.optionalNullable(s.string()),
  });
