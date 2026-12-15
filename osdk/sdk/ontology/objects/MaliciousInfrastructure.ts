import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CertificateTransparencyWatch } from './CertificateTransparencyWatch.js';
import type { PhishingCampaign } from './PhishingCampaign.js';
import type { ClassificationResult } from './ClassificationResult.js';
import type { MaturityAssessment } from './MaturityAssessment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MaliciousInfrastructure {
  export type PropertyKeys =
    | 'assessmentId'
    | 'campaignId'
    | 'createdAt'
    | 'domainName'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'firstSeen'
    | 'governanceStatus'
    | 'ipAddress'
    | 'isActive'
    | 'lastSeen'
    | 'resultId'
    | 'riskScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessedEntity: $SingleLinkAccessor<MaturityAssessment>;
    readonly campaignRecord: $SingleLinkAccessor<PhishingCampaign>;
    readonly infrastructureRecord: $SingleLinkAccessor<ClassificationResult>;
    readonly watchedInfrastructures: CertificateTransparencyWatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CampaignId'
     */
    readonly campaignId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainName'
     */
    readonly domainName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FirstSeen'
     */
    readonly firstSeen: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IpAddress'
     */
    readonly ipAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSeen'
     */
    readonly lastSeen: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResultId'
     */
    readonly resultId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskScore'
     */
    readonly riskScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaliciousInfrastructure, MaliciousInfrastructure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaliciousInfrastructure.Props = keyof MaliciousInfrastructure.Props,
  > = $Osdk.Instance<MaliciousInfrastructure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaliciousInfrastructure.Props = keyof MaliciousInfrastructure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaliciousInfrastructure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaliciousInfrastructure';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaliciousInfrastructure.ObjectSet;
    props: MaliciousInfrastructure.Props;
    linksType: MaliciousInfrastructure.Links;
    strictProps: MaliciousInfrastructure.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MaliciousInfrastructure';
    description: 'A tracked domain, IP, or hosting entity identified as part of adversarial infrastructure through passive DNS, CT monitoring, or phishing analysis.';
    displayName: 'Malicious Infrastructure';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assessedEntity: $ObjectMetadata.Link<MaturityAssessment, false>;
      campaignRecord: $ObjectMetadata.Link<PhishingCampaign, false>;
      infrastructureRecord: $ObjectMetadata.Link<ClassificationResult, false>;
      watchedInfrastructures: $ObjectMetadata.Link<CertificateTransparencyWatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CampaignId'
       */
      campaignId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainName'
       */
      domainName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FirstSeen'
       */
      firstSeen: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IpAddress'
       */
      ipAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSeen'
       */
      lastSeen: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResultId'
       */
      resultId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskScore'
       */
      riskScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MaliciousInfrastructure';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaliciousInfrastructure = {
  type: 'object',
  apiName: 'MaliciousInfrastructure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaliciousInfrastructure',
  },
} satisfies MaliciousInfrastructure & { internalDoNotUseMetadata: { rid: string } } as MaliciousInfrastructure;
