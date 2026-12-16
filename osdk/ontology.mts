import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMaliciousInfrastructure = defineObject({
  apiName: "MaliciousInfrastructure",
  displayName: "Malicious Infrastructure",
  pluralDisplayName: "Malicious Infrastructures",
  description: "A tracked piece of attacker-controlled infrastructure (domain, IP, or hosting node) identified through passive DNS, CT logs, or honeypot sweeps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorType: str(),
    firstSeen: ts(),
    lastSeen: ts(),
    confidenceScore: dbl(),
    isActivelyMalicious: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhishingCampaign = defineObject({
  apiName: "PhishingCampaign",
  displayName: "Phishing Campaign",
  pluralDisplayName: "Phishing Campaigns",
  description: "A coordinated phishing operation tracked across brand-impersonation clusters, SMS-smishing waves, and email-gateway phishing events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    impersonatedBrand: str(),
    deliveryChannel: str(),
    campaignStart: ts(),
    campaignEnd: ts(),
    severityLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificateTransparencyWatch = defineObject({
  apiName: "CertificateTransparencyWatch",
  displayName: "CT Watch",
  pluralDisplayName: "CT Watchs",
  description: "A monitored certificate-transparency feed or watch entry tracking new TLS certificates issued for suspicious or newly registered domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    watchSource: str(),
    watchPeriod: str(),
    certificateCount: int(),
    anomalyRatio: dbl(),
    lastTick: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoneypotPublication = defineObject({
  apiName: "HoneypotPublication",
  displayName: "Honeypot Publication",
  pluralDisplayName: "Honeypot Publications",
  description: "A published Cloudflare honeypot artifact containing scanner-probe data and HTTP response signatures for threat attribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDate: ts(),
    scannerCount: int(),
    probeCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaturityAssessment = defineObject({
  apiName: "MaturityAssessment",
  displayName: "Maturity Assessment",
  pluralDisplayName: "Maturity Assessments",
  description: "A scored evaluation of the Yabai actor pipeline's operational maturity using the radicle fitness function and ADR compliance checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    overallScore: dbl(),
    adrComplianceCount: int(),
    adrTotalCount: int(),
    radicleMirrorSynced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassificationResult = defineObject({
  apiName: "ClassificationResult",
  displayName: "Classification Result",
  pluralDisplayName: "Classification Results",
  description: "The output of a chunk-level classification pass assigning threat categories and confidence to ingested Kotoba EDN records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFile: str(),
    assignedCategory: str(),
    confidence: dbl(),
    classifiedAt: ts(),
    requiresReview: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignInfrastructure = defineLink({
  apiName: "campaignInfrastructure",
  one: {
    object: objPhishingCampaign,
    metadata: {
      apiName: "infrastructureRecords",
      displayName: "infrastructureRecords",
      pluralDisplayName: "infrastructureRecords",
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
  manyForeignKeyProperty: "entityId",
});

export const linkWatchDetectedInfrastructure = defineLink({
  apiName: "watchDetectedInfrastructure",
  one: {
    object: objCertificateTransparencyWatch,
    metadata: {
      apiName: "detectedIndicators",
      displayName: "detectedIndicators",
      pluralDisplayName: "detectedIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "watchRecord",
      displayName: "watchRecord",
      pluralDisplayName: "watchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoneypotAttributedCampaign = defineLink({
  apiName: "honeypotAttributedCampaign",
  one: {
    object: objHoneypotPublication,
    metadata: {
      apiName: "attributedCampaigns",
      displayName: "attributedCampaigns",
      pluralDisplayName: "attributedCampaigns",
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
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentCoversPipeline = defineLink({
  apiName: "assessmentCoversPipeline",
  one: {
    object: objMaturityAssessment,
    metadata: {
      apiName: "coveredWatches",
      displayName: "coveredWatches",
      pluralDisplayName: "coveredWatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificateTransparencyWatch,
    metadata: {
      apiName: "assessmentRecord",
      displayName: "assessmentRecord",
      pluralDisplayName: "assessmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassificationOfInfrastructure = defineLink({
  apiName: "classificationOfInfrastructure",
  one: {
    object: objClassificationResult,
    metadata: {
      apiName: "classifiedIndicators",
      displayName: "classifiedIndicators",
      pluralDisplayName: "classifiedIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "classificationRecord",
      displayName: "classificationRecord",
      pluralDisplayName: "classificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yabaiActorThreatOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yabaiActorThreatOntologyGovernedRecords",
      displayName: "yabaiActorThreatOntologyGovernedRecords",
      pluralDisplayName: "yabaiActorThreatOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yabaiActorThreatOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yabaiActorThreatOntologyDomainItems",
      displayName: "yabaiActorThreatOntologyDomainItems",
      pluralDisplayName: "yabaiActorThreatOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaliciousInfrastructure,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFlagInfrastructure = defineCreateObjectAction({
  objectType: objMaliciousInfrastructure,
  apiName: "flag-infrastructure",
  displayName: "Flag Infrastructure",
  description: "Marks a malicious infrastructure record as actively malicious and increments the confidence score based on new evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorType: reqStr(),
    firstSeen: reqTs(),
    lastSeen: reqTs(),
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
  description: "Recalculates the severity level and confidence of a phishing campaign using brand-impersonation scorer ADR-0003.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    impersonatedBrand: reqStr(),
    deliveryChannel: reqStr(),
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
  description: "Executes a single ct-watch-tick cycle, fetching new certificates and updating anomaly ratios and last-tick timestamps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    watchSource: reqStr(),
    watchPeriod: reqStr(),
    certificateCount: reqInt(),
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
  description: "Promotes a honeypot publication from draft to published state, validating the egress-permitted gate and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    scannerCount: reqInt(),
    probeCount: reqInt(),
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
  description: "Runs the radicle fitness function to compute an overall maturity score and check ADR compliance across all tracked ADRs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    overallScore: reqDbl(),
    adrComplianceCount: reqInt(),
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
  displayName: "Classify Chunk",
  description: "Assigns a threat category and confidence score to an ingested Kotoba EDN chunk and flags for review if confidence is below threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFile: reqStr(),
    assignedCategory: reqStr(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
