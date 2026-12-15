export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yabai-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yabai-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yabaithreatintel" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYabaiActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yabai Threat Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking malicious infrastructure, certificate transparency signals, phishing campaigns, and automated classification pipelines within the Itonami Yabai threat-intelligence platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yabai-threat-intel-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MaliciousInfrastructure": "entityId",
  "CertificateTransparencyWatch": "watchId",
  "PhishingCampaign": "campaignId",
  "ClassificationResult": "resultId",
  "MaturityAssessment": "assessmentId",
  "HoneypotPublication": "publicationId"
} as const;
export const ACTION_BINDINGS = {
  "flag-infrastructure": {
    "objectType": "MaliciousInfrastructure",
    "primaryKey": "entityId"
  },
  "run-ct-watch-tick": {
    "objectType": "CertificateTransparencyWatch",
    "primaryKey": "watchId"
  },
  "classify-chunk": {
    "objectType": "ClassificationResult",
    "primaryKey": "resultId"
  },
  "score-phishing-campaign": {
    "objectType": "PhishingCampaign",
    "primaryKey": "campaignId"
  },
  "publish-honeypot": {
    "objectType": "HoneypotPublication",
    "primaryKey": "publicationId"
  },
  "assess-maturity": {
    "objectType": "MaturityAssessment",
    "primaryKey": "assessmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
