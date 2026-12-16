import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyChunk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedCategory: {
      displayName: 'AssignedCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    classifiedAt: {
      displayName: 'ClassifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresReview: {
      displayName: 'RequiresReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceFile: {
      displayName: 'SourceFile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a threat category and confidence score to an ingested Kotoba EDN chunk and flags for review if confidence is below threshold.
   */
  export interface Params {
    readonly assignedCategory: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly classifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceFile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a threat category and confidence score to an ingested Kotoba EDN chunk and flags for review if confidence is below threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyChunk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyChunk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a threat category and confidence score to an ingested Kotoba EDN chunk and flags for review if confidence is below threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedCategory
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [classifiedAt]
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresReview]
 * @param {ActionParam.PrimitiveType<"string">} sourceFile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyChunk extends ActionDefinition<classifyChunk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyChunk';
    description: 'Assigns a threat category and confidence score to an ingested Kotoba EDN chunk and flags for review if confidence is below threshold.';
    displayName: 'Classify Chunk';
    modifiedEntities: {
      ClassificationResult: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyChunk.ParamsDefinition;
    rid: 'ri.action.classify-chunk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-chunk';

    signatures: classifyChunk.Signatures;
  };
  apiName: 'classifyChunk';
  type: 'action';
  unsanitizedApiName: 'classify-chunk';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyChunk: classifyChunk = {
  apiName: 'classifyChunk',
  type: 'action',
  unsanitizedApiName: 'classify-chunk',
  osdkMetadata: $osdkMetadata,
};
