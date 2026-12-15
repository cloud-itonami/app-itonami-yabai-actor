import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaliciousInfrastructure } from './MaliciousInfrastructure.js';
import type { HoneypotPublication } from './HoneypotPublication.js';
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

export namespace PhishingCampaign {
  export type PropertyKeys =
    | 'campaignId'
    | 'campaignType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'firstObserved'
    | 'governanceStatus'
    | 'impersonatedBrand'
    | 'isGftdRelated'
    | 'publicationId'
    | 'sampleCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly campaignInfrastructures: MaliciousInfrastructure.ObjectSet;
    readonly publicationRecord: $SingleLinkAccessor<HoneypotPublication>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CampaignId'
     */
    readonly campaignId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CampaignType'
     */
    readonly campaignType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FirstObserved'
     */
    readonly firstObserved: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImpersonatedBrand'
     */
    readonly impersonatedBrand: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsGftdRelated'
     */
    readonly isGftdRelated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationId'
     */
    readonly publicationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleCount'
     */
    readonly sampleCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PhishingCampaign, PhishingCampaign.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhishingCampaign.Props = keyof PhishingCampaign.Props,
  > = $Osdk.Instance<PhishingCampaign, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhishingCampaign.Props = keyof PhishingCampaign.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhishingCampaign extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhishingCampaign';
  primaryKeyApiName: 'campaignId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhishingCampaign.ObjectSet;
    props: PhishingCampaign.Props;
    linksType: PhishingCampaign.Links;
    strictProps: PhishingCampaign.StrictProps;
    requiredProps: 'campaignId';
    apiName: 'PhishingCampaign';
    description: 'A tracked phishing or smishing campaign with associated infrastructure, brand impersonation targets, and classification results.';
    displayName: 'Phishing Campaign';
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
      campaignInfrastructures: $ObjectMetadata.Link<MaliciousInfrastructure, true>;
      publicationRecord: $ObjectMetadata.Link<HoneypotPublication, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'campaignId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CampaignId'
       */
      campaignId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CampaignType'
       */
      campaignType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FirstObserved'
       */
      firstObserved: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImpersonatedBrand'
       */
      impersonatedBrand: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsGftdRelated'
       */
      isGftdRelated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationId'
       */
      publicationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleCount'
       */
      sampleCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.PhishingCampaign';
    status: 'ACTIVE';
    titleProperty: 'campaignId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhishingCampaign = {
  type: 'object',
  apiName: 'PhishingCampaign',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'campaignId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhishingCampaign',
  },
} satisfies PhishingCampaign & { internalDoNotUseMetadata: { rid: string } } as PhishingCampaign;
