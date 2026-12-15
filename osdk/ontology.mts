import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-yabai-actor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMaliciousInfrastructure = defineObject({
  apiName: "MaliciousInfrastructure",
  displayName: "Malicious Infrastructure",
  pluralDisplayName: "Malicious Infrastructures",
  description: "A tracked domain, IP, or hosting entity identified as part of adversarial infrastructure through passive DNS, CT monitoring, or phishing analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    ipAddress: str(),
    firstSeen: ts(),
    lastSeen: ts(),
    riskScore: dbl(),
    isActive: bool(),
    campaignId: str(),
    resultId: str(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificateTransparencyWatch = defineObject({
  apiName: "CertificateTransparencyWatch",
  displayName: "CT Watch Record",
  pluralDisplayName: "CT Watch Records",
  description: "A monitored certificate transparency feed entry tracking new or revoked certificates for adversarial domains.",
  primaryKeyPropertyApiName: "watchId",
  titlePropertyApiName: "watchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    watchId: str(),
    feedName: str(),
    watchWindow: str(),
    certificateCount: int(),
    lastTick: ts(),
    isWorldwide: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhishingCampaign = defineObject({
  apiName: "PhishingCampaign",
  displayName: "Phishing Campaign",
  pluralDisplayName: "Phishing Campaigns",
  description: "A tracked phishing or smishing campaign with associated infrastructure, brand impersonation targets, and classification results.",
  primaryKeyPropertyApiName: "campaignId",
  titlePropertyApiName: "campaignId",
  implementsInterfaces: interfaceMapping,
  properties: {
    campaignId: str(),
    campaignType: str(),
    impersonatedBrand: str(),
    sampleCount: int(),
    firstObserved: ts(),
    isGftdRelated: bool(),
    publicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassificationResult = defineObject({
  apiName: "ClassificationResult",
  displayName: "Classification Result",
  pluralDisplayName: "Classification Results",
  description: "Output of the yabai-classify Hermes profile applied to a chunk of threat data, producing structured labels and confidence scores.",
  primaryKeyPropertyApiName: "resultId",
  titlePropertyApiName: "resultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    resultId: str(),
    sourceChunkId: str(),
    classificationLabel: str(),
    confidenceScore: dbl(),
    classifiedAt: ts(),
    requiresReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaturityAssessment = defineObject({
  apiName: "MaturityAssessment",
  displayName: "Maturity Assessment",
  pluralDisplayName: "Maturity Assessments",
  description: "A fitness-function evaluation of a tracked entity or pipeline per ADR-0005, measuring operational maturity and radicle-mirror alignment.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    targetEntityId: str(),
    maturityScore: dbl(),
    assessmentDate: ts(),
    radicleMirrorStatus: str(),
    isPassing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoneypotPublication = defineObject({
  apiName: "HoneypotPublication",
  displayName: "Honeypot Publication",
  pluralDisplayName: "Honeypot Publications",
  description: "A published Cloudflare honeypot artifact per ADR-0006, tracking publication boundaries and residency constraints.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    workflowRunId: str(),
    publishedAt: ts(),
    artifactCount: int(),
    residencyRegion: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInfrastructureWatched = defineLink({
  apiName: "infrastructureWatched",
  one: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "watchedInfrastructures",
      displayName: "watchedInfrastructures",
      pluralDisplayName: "watchedInfrastructures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificateTransparencyWatch,
    metadata: {
      apiName: "watchRecord",
      displayName: "watchRecord",
      pluralDisplayName: "watchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignUsesInfrastructure = defineLink({
  apiName: "campaignUsesInfrastructure",
  one: {
    object: objPhishingCampaign,
    metadata: {
      apiName: "campaignInfrastructures",
      displayName: "campaignInfrastructures",
      pluralDisplayName: "campaignInfrastructures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "campaignRecord",
      displayName: "campaignRecord",
      pluralDisplayName: "campaignRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "campaignId",
});

export const linkClassificationOfInfrastructure = defineLink({
  apiName: "classificationOfInfrastructure",
  one: {
    object: objClassificationResult,
    metadata: {
      apiName: "classificationResults",
      displayName: "classificationResults",
      pluralDisplayName: "classificationResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "infrastructureRecord",
      displayName: "infrastructureRecord",
      pluralDisplayName: "infrastructureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "resultId",
});

export const linkMaturityAssessesEntity = defineLink({
  apiName: "maturityAssessesEntity",
  one: {
    object: objMaturityAssessment,
    metadata: {
      apiName: "maturityAssessments",
      displayName: "maturityAssessments",
      pluralDisplayName: "maturityAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "assessedEntity",
      displayName: "assessedEntity",
      pluralDisplayName: "assessedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkHoneypotPublishesCampaign = defineLink({
  apiName: "honeypotPublishesCampaign",
  one: {
    object: objHoneypotPublication,
    metadata: {
      apiName: "publishedCampaigns",
      displayName: "publishedCampaigns",
      pluralDisplayName: "publishedCampaigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhishingCampaign,
    metadata: {
      apiName: "publicationRecord",
      displayName: "publicationRecord",
      pluralDisplayName: "publicationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "publicationId",
});

export const actionFlagInfrastructure = defineCreateObjectAction({
  objectType: objMaliciousInfrastructure,
  apiName: "flag-infrastructure",
  displayName: "Flag Infrastructure",
  description: "Marks a malicious infrastructure entity as active and increments its risk score based on new observations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    ipAddress: reqStr(),
    firstSeen: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCtWatchTick = defineCreateObjectAction({
  objectType: objCertificateTransparencyWatch,
  apiName: "run-ct-watch-tick",
  displayName: "Run CT Watch Tick",
  description: "Triggers a single polling tick against the specified CT feed, updating certificateCount and lastTick.",
  status: "active",
  parameterConfiguration: {
    watchId: reqStr(),
    feedName: reqStr(),
    watchWindow: reqStr(),
    certificateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyChunk = defineCreateObjectAction({
  objectType: objClassificationResult,
  apiName: "classify-chunk",
  displayName: "Classify Data Chunk",
  description: "Dispatches a data chunk to the yabai-classify Hermes profile for automated threat classification.",
  status: "active",
  parameterConfiguration: {
    resultId: reqStr(),
    sourceChunkId: reqStr(),
    classificationLabel: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScorePhishingCampaign = defineCreateObjectAction({
  objectType: objPhishingCampaign,
  apiName: "score-phishing-campaign",
  displayName: "Score Phishing Campaign",
  description: "Applies the brand-impersonation scorer per ADR-0003 to compute a campaign-level risk aggregate.",
  status: "active",
  parameterConfiguration: {
    campaignId: reqStr(),
    campaignType: reqStr(),
    impersonatedBrand: reqStr(),
    sampleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishHoneypot = defineCreateObjectAction({
  objectType: objHoneypotPublication,
  apiName: "publish-honeypot",
  displayName: "Publish Honeypot",
  description: "Initiates the Cloudflare honeypot publication workflow respecting residency boundaries per ADR-0006.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    workflowRunId: reqStr(),
    publishedAt: reqTs(),
    artifactCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessMaturity = defineCreateObjectAction({
  objectType: objMaturityAssessment,
  apiName: "assess-maturity",
  displayName: "Assess Maturity",
  description: "Runs the maturity fitness function against a tracked entity and records the radicle-mirror alignment status.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    targetEntityId: reqStr(),
    maturityScore: reqDbl(),
    assessmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
