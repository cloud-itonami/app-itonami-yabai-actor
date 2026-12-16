<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yabai-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yabai-actor-v1`
- **Display Name**: Yabai Actor Threat Intelligence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yabaiActorThreatOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yabaiActorThreatOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MaliciousInfrastructure` (PK: `entityId`) — A tracked piece of attacker-controlled infrastructure (domain, IP, or hosting node) identified through passive DNS, CT logs, or honeypot sweeps.
- `PhishingCampaign` (PK: `entityId`) — A coordinated phishing operation tracked across brand-impersonation clusters, SMS-smishing waves, and email-gateway phishing events.
- `CertificateTransparencyWatch` (PK: `entityId`) — A monitored certificate-transparency feed or watch entry tracking new TLS certificates issued for suspicious or newly registered domains.
- `HoneypotPublication` (PK: `entityId`) — A published Cloudflare honeypot artifact containing scanner-probe data and HTTP response signatures for threat attribution.
- `MaturityAssessment` (PK: `entityId`) — A scored evaluation of the Yabai actor pipeline's operational maturity using the radicle fitness function and ADR compliance checks.
- `ClassificationResult` (PK: `entityId`) — The output of a chunk-level classification pass assigning threat categories and confidence to ingested Kotoba EDN records.
