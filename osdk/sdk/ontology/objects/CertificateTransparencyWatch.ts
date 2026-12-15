import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaliciousInfrastructure } from './MaliciousInfrastructure.js';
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

export namespace CertificateTransparencyWatch {
  export type PropertyKeys =
    | 'certificateCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'feedName'
    | 'governanceStatus'
    | 'isWorldwide'
    | 'lastTick'
    | 'updatedAt'
    | 'validationDigest'
    | 'watchId'
    | 'watchWindow';

  export interface Links {
    readonly watchRecord: $SingleLinkAccessor<MaliciousInfrastructure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificateCount'
     */
    readonly certificateCount: $PropType['integer'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeedName'
     */
    readonly feedName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsWorldwide'
     */
    readonly isWorldwide: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTick'
     */
    readonly lastTick: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WatchId'
     */
    readonly watchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'WatchWindow'
     */
    readonly watchWindow: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CertificateTransparencyWatch, CertificateTransparencyWatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CertificateTransparencyWatch.Props = keyof CertificateTransparencyWatch.Props,
  > = $Osdk.Instance<CertificateTransparencyWatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CertificateTransparencyWatch.Props = keyof CertificateTransparencyWatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CertificateTransparencyWatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CertificateTransparencyWatch';
  primaryKeyApiName: 'watchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CertificateTransparencyWatch.ObjectSet;
    props: CertificateTransparencyWatch.Props;
    linksType: CertificateTransparencyWatch.Links;
    strictProps: CertificateTransparencyWatch.StrictProps;
    requiredProps: 'watchId';
    apiName: 'CertificateTransparencyWatch';
    description: 'A monitored certificate transparency feed entry tracking new or revoked certificates for adversarial domains.';
    displayName: 'CT Watch Record';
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
      watchRecord: $ObjectMetadata.Link<MaliciousInfrastructure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'watchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificateCount'
       */
      certificateCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeedName'
       */
      feedName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsWorldwide'
       */
      isWorldwide: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTick'
       */
      lastTick: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WatchId'
       */
      watchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WatchWindow'
       */
      watchWindow: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CertificateTransparencyWatch';
    status: 'ACTIVE';
    titleProperty: 'watchId';
    type: 'object';
    visibility: undefined;
  };
}

export const CertificateTransparencyWatch = {
  type: 'object',
  apiName: 'CertificateTransparencyWatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'watchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CertificateTransparencyWatch',
  },
} satisfies CertificateTransparencyWatch & {
  internalDoNotUseMetadata: { rid: string };
} as CertificateTransparencyWatch;
