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

export namespace ClassificationResult {
  export type PropertyKeys =
    | 'classificationLabel'
    | 'classifiedAt'
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'requiresReview'
    | 'resultId'
    | 'sourceChunkId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly classificationResults: MaliciousInfrastructure.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClassificationLabel'
     */
    readonly classificationLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassifiedAt'
     */
    readonly classifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresReview'
     */
    readonly requiresReview: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResultId'
     */
    readonly resultId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourceChunkId'
     */
    readonly sourceChunkId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ClassificationResult, ClassificationResult.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClassificationResult.Props = keyof ClassificationResult.Props,
  > = $Osdk.Instance<ClassificationResult, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClassificationResult.Props = keyof ClassificationResult.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ClassificationResult extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ClassificationResult';
  primaryKeyApiName: 'resultId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ClassificationResult.ObjectSet;
    props: ClassificationResult.Props;
    linksType: ClassificationResult.Links;
    strictProps: ClassificationResult.StrictProps;
    requiredProps: 'resultId';
    apiName: 'ClassificationResult';
    description: 'Output of the yabai-classify Hermes profile applied to a chunk of threat data, producing structured labels and confidence scores.';
    displayName: 'Classification Result';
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
      classificationResults: $ObjectMetadata.Link<MaliciousInfrastructure, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'resultId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClassificationLabel'
       */
      classificationLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassifiedAt'
       */
      classifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresReview'
       */
      requiresReview: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResultId'
       */
      resultId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceChunkId'
       */
      sourceChunkId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ClassificationResult';
    status: 'ACTIVE';
    titleProperty: 'resultId';
    type: 'object';
    visibility: undefined;
  };
}

export const ClassificationResult = {
  type: 'object',
  apiName: 'ClassificationResult',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'resultId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ClassificationResult',
  },
} satisfies ClassificationResult & { internalDoNotUseMetadata: { rid: string } } as ClassificationResult;
