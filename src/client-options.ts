import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Authorization header using the Bearer scheme.
   *
   * @remarks
   * Unset, it is read from `AEMBIT_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
  /**
   * Use Aembit Edge API access token obtained via the /edge/v1/auth endpoint
   *
   * @remarks
   * Unset, it is read from `AEMBIT_EDGE_API_AUTH`.
   */
  readonly edgeApiAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    baseUrl?: string;
    /** Aembit Tenant ID @default "tenant" */
    tenant?: string;
  };
};
