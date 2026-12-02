import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessAuthorizationEvent } from "./resources/access-authorization-event.js";
import { AccessConditionApi } from "./resources/access-condition-api.js";
import { AccessConditionV2 } from "./resources/access-condition-v2.js";
import { AccessPolicyDeprecated } from "./resources/access-policy-deprecated.js";
import { AccessPolicyV2 } from "./resources/access-policy-v2.js";
import { AgentController } from "./resources/agent-controller.js";
import { AuditLog } from "./resources/audit-log.js";
import { Auth } from "./resources/auth.js";
import { ClientWorkload } from "./resources/client-workload.js";
import { Compliance } from "./resources/compliance.js";
import { ContentSecurityApi } from "./resources/content-security-api.js";
import { CredentialProviderDeprecated } from "./resources/credential-provider-deprecated.js";
import { CredentialProviderIntegration } from "./resources/credential-provider-integration.js";
import { CredentialProviderV2 } from "./resources/credential-provider-v2.js";
import { Credentials } from "./resources/credentials.js";
import { DiscoveryIntegration } from "./resources/discovery-integration.js";
import { DiscoveryServerWorkloadDraft } from "./resources/discovery-server-workload-draft.js";
import { Health } from "./resources/health.js";
import { IntegrationApi } from "./resources/integration-api.js";
import { IntegrationV2 } from "./resources/integration-v2.js";
import { LogStreamApi } from "./resources/log-stream-api.js";
import { MfaSignOnPolicy } from "./resources/mfa-sign-on-policy.js";
import { Policy } from "./resources/policy.js";
import { ResourceSet } from "./resources/resource-set.js";
import { Role } from "./resources/role.js";
import { Routing } from "./resources/routing.js";
import { ServerWorkload } from "./resources/server-workload.js";
import { SignOnPolicy } from "./resources/sign-on-policy.js";
import { SsoIdentityProvider } from "./resources/sso-identity-provider.js";
import { SsoSignOnPolicy } from "./resources/sso-sign-on-policy.js";
import { StandaloneCertificateAuthority } from "./resources/standalone-certificate-authority.js";
import { StandaloneTlsDecrypt } from "./resources/standalone-tls-decrypt.js";
import { TlsDecrypt } from "./resources/tls-decrypt.js";
import { TrustProviderSecret } from "./resources/trust-provider-secret.js";
import { TrustProvider } from "./resources/trust-provider.js";
import { User } from "./resources/user.js";
import { WorkloadEvent } from "./resources/workload-event.js";
import { buildServers, type Servers } from "./servers.js";

export class AembitClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessAuthorizationEvent?: AccessAuthorizationEvent;
  #accessConditionApi?: AccessConditionApi;
  #accessConditionV2?: AccessConditionV2;
  #accessPolicyDeprecated?: AccessPolicyDeprecated;
  #accessPolicyV2?: AccessPolicyV2;
  #agentController?: AgentController;
  #auditLog?: AuditLog;
  #auth2?: Auth;
  #clientWorkload?: ClientWorkload;
  #compliance?: Compliance;
  #contentSecurityApi?: ContentSecurityApi;
  #credentialProviderDeprecated?: CredentialProviderDeprecated;
  #credentialProviderIntegration?: CredentialProviderIntegration;
  #credentialProviderV2?: CredentialProviderV2;
  #credentials?: Credentials;
  #discoveryIntegration?: DiscoveryIntegration;
  #discoveryServerWorkloadDraft?: DiscoveryServerWorkloadDraft;
  #health?: Health;
  #integrationApi?: IntegrationApi;
  #integrationV2?: IntegrationV2;
  #logStreamApi?: LogStreamApi;
  #mfaSignOnPolicy?: MfaSignOnPolicy;
  #policy?: Policy;
  #resourceSet?: ResourceSet;
  #role?: Role;
  #routing?: Routing;
  #serverWorkload?: ServerWorkload;
  #signOnPolicy?: SignOnPolicy;
  #ssoIdentityProvider?: SsoIdentityProvider;
  #ssoSignOnPolicy?: SsoSignOnPolicy;
  #standaloneCertificateAuthority?: StandaloneCertificateAuthority;
  #standaloneTlsDecrypt?: StandaloneTlsDecrypt;
  #tlsDecrypt?: TlsDecrypt;
  #trustProvider?: TrustProvider;
  #trustProviderSecret?: TrustProviderSecret;
  #user?: User;
  #workloadEvent?: WorkloadEvent;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AEMBIT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AembitClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessAuthorizationEvent(): AccessAuthorizationEvent {
    return (this.#accessAuthorizationEvent ??= new AccessAuthorizationEvent(this.#rawClient, this.#servers));
  }

  get accessConditionApi(): AccessConditionApi {
    return (this.#accessConditionApi ??= new AccessConditionApi(this.#rawClient, this.#servers));
  }

  get accessConditionV2(): AccessConditionV2 {
    return (this.#accessConditionV2 ??= new AccessConditionV2(this.#rawClient, this.#servers));
  }

  get accessPolicyDeprecated(): AccessPolicyDeprecated {
    return (this.#accessPolicyDeprecated ??= new AccessPolicyDeprecated(this.#rawClient, this.#servers));
  }

  get accessPolicyV2(): AccessPolicyV2 {
    return (this.#accessPolicyV2 ??= new AccessPolicyV2(this.#rawClient, this.#servers));
  }

  get agentController(): AgentController {
    return (this.#agentController ??= new AgentController(this.#rawClient, this.#servers));
  }

  get auditLog(): AuditLog {
    return (this.#auditLog ??= new AuditLog(this.#rawClient, this.#servers));
  }

  get auth2(): Auth {
    return (this.#auth2 ??= new Auth(this.#rawClient, this.#servers));
  }

  get clientWorkload(): ClientWorkload {
    return (this.#clientWorkload ??= new ClientWorkload(this.#rawClient, this.#servers));
  }

  get compliance(): Compliance {
    return (this.#compliance ??= new Compliance(this.#rawClient, this.#servers));
  }

  get contentSecurityApi(): ContentSecurityApi {
    return (this.#contentSecurityApi ??= new ContentSecurityApi(this.#rawClient, this.#servers));
  }

  get credentialProviderDeprecated(): CredentialProviderDeprecated {
    return (this.#credentialProviderDeprecated ??= new CredentialProviderDeprecated(
      this.#rawClient,
      this.#servers,
    ));
  }

  get credentialProviderIntegration(): CredentialProviderIntegration {
    return (this.#credentialProviderIntegration ??= new CredentialProviderIntegration(
      this.#rawClient,
      this.#servers,
    ));
  }

  get credentialProviderV2(): CredentialProviderV2 {
    return (this.#credentialProviderV2 ??= new CredentialProviderV2(this.#rawClient, this.#servers));
  }

  get credentials(): Credentials {
    return (this.#credentials ??= new Credentials(this.#rawClient, this.#servers, this.#auth));
  }

  get discoveryIntegration(): DiscoveryIntegration {
    return (this.#discoveryIntegration ??= new DiscoveryIntegration(this.#rawClient, this.#servers));
  }

  get discoveryServerWorkloadDraft(): DiscoveryServerWorkloadDraft {
    return (this.#discoveryServerWorkloadDraft ??= new DiscoveryServerWorkloadDraft(
      this.#rawClient,
      this.#servers,
    ));
  }

  get health(): Health {
    return (this.#health ??= new Health(this.#rawClient, this.#servers));
  }

  get integrationApi(): IntegrationApi {
    return (this.#integrationApi ??= new IntegrationApi(this.#rawClient, this.#servers));
  }

  get integrationV2(): IntegrationV2 {
    return (this.#integrationV2 ??= new IntegrationV2(this.#rawClient, this.#servers));
  }

  get logStreamApi(): LogStreamApi {
    return (this.#logStreamApi ??= new LogStreamApi(this.#rawClient, this.#servers));
  }

  get mfaSignOnPolicy(): MfaSignOnPolicy {
    return (this.#mfaSignOnPolicy ??= new MfaSignOnPolicy(this.#rawClient, this.#servers));
  }

  get policy(): Policy {
    return (this.#policy ??= new Policy(this.#rawClient, this.#servers));
  }

  get resourceSet(): ResourceSet {
    return (this.#resourceSet ??= new ResourceSet(this.#rawClient, this.#servers));
  }

  get role(): Role {
    return (this.#role ??= new Role(this.#rawClient, this.#servers));
  }

  get routing(): Routing {
    return (this.#routing ??= new Routing(this.#rawClient, this.#servers));
  }

  get serverWorkload(): ServerWorkload {
    return (this.#serverWorkload ??= new ServerWorkload(this.#rawClient, this.#servers));
  }

  get signOnPolicy(): SignOnPolicy {
    return (this.#signOnPolicy ??= new SignOnPolicy(this.#rawClient, this.#servers));
  }

  get ssoIdentityProvider(): SsoIdentityProvider {
    return (this.#ssoIdentityProvider ??= new SsoIdentityProvider(this.#rawClient, this.#servers));
  }

  get ssoSignOnPolicy(): SsoSignOnPolicy {
    return (this.#ssoSignOnPolicy ??= new SsoSignOnPolicy(this.#rawClient, this.#servers));
  }

  get standaloneCertificateAuthority(): StandaloneCertificateAuthority {
    return (this.#standaloneCertificateAuthority ??= new StandaloneCertificateAuthority(
      this.#rawClient,
      this.#servers,
    ));
  }

  get standaloneTlsDecrypt(): StandaloneTlsDecrypt {
    return (this.#standaloneTlsDecrypt ??= new StandaloneTlsDecrypt(this.#rawClient, this.#servers));
  }

  get tlsDecrypt(): TlsDecrypt {
    return (this.#tlsDecrypt ??= new TlsDecrypt(this.#rawClient, this.#servers));
  }

  get trustProvider(): TrustProvider {
    return (this.#trustProvider ??= new TrustProvider(this.#rawClient, this.#servers));
  }

  get trustProviderSecret(): TrustProviderSecret {
    return (this.#trustProviderSecret ??= new TrustProviderSecret(this.#rawClient, this.#servers));
  }

  get user(): User {
    return (this.#user ??= new User(this.#rawClient, this.#servers));
  }

  get workloadEvent(): WorkloadEvent {
    return (this.#workloadEvent ??= new WorkloadEvent(this.#rawClient, this.#servers));
  }
}
