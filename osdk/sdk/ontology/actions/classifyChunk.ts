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
    classificationLabel: {
      displayName: 'ClassificationLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classifiedAt: {
      displayName: 'ClassifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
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
    requiresReview: {
      displayName: 'RequiresReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resultId: {
      displayName: 'ResultId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceChunkId: {
      displayName: 'SourceChunkId';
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
   * Dispatches a data chunk to the yabai-classify Hermes profile for automated threat classification.
   */
  export interface Params {
    readonly classificationLabel: ActionParam.PrimitiveType<'string'>;

    readonly classifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resultId: ActionParam.PrimitiveType<'string'>;

    readonly sourceChunkId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a data chunk to the yabai-classify Hermes profile for automated threat classification.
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
 * Dispatches a data chunk to the yabai-classify Hermes profile for automated threat classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} classificationLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [classifiedAt]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresReview]
 * @param {ActionParam.PrimitiveType<"string">} resultId
 * @param {ActionParam.PrimitiveType<"string">} sourceChunkId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyChunk extends ActionDefinition<classifyChunk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyChunk';
    description: 'Dispatches a data chunk to the yabai-classify Hermes profile for automated threat classification.';
    displayName: 'Classify Data Chunk';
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
