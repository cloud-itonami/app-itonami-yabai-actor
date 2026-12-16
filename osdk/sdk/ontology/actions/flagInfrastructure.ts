import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagInfrastructure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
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
    firstSeen: {
      displayName: 'FirstSeen';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorType: {
      displayName: 'IndicatorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActivelyMalicious: {
      displayName: 'IsActivelyMalicious';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSeen: {
      displayName: 'LastSeen';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Marks a malicious infrastructure record as actively malicious and increments the confidence score based on new evidence.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeen: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indicatorType: ActionParam.PrimitiveType<'string'>;

    readonly isActivelyMalicious?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSeen: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a malicious infrastructure record as actively malicious and increments the confidence score based on new evidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagInfrastructure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagInfrastructure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a malicious infrastructure record as actively malicious and increments the confidence score based on new evidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} firstSeen
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indicatorType
 * @param {ActionParam.PrimitiveType<"boolean">} [isActivelyMalicious]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSeen
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagInfrastructure extends ActionDefinition<flagInfrastructure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagInfrastructure';
    description: 'Marks a malicious infrastructure record as actively malicious and increments the confidence score based on new evidence.';
    displayName: 'Flag Infrastructure';
    modifiedEntities: {
      MaliciousInfrastructure: {
        created: true;
        modified: false;
      };
    };
    parameters: flagInfrastructure.ParamsDefinition;
    rid: 'ri.action.flag-infrastructure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-infrastructure';

    signatures: flagInfrastructure.Signatures;
  };
  apiName: 'flagInfrastructure';
  type: 'action';
  unsanitizedApiName: 'flag-infrastructure';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagInfrastructure: flagInfrastructure = {
  apiName: 'flagInfrastructure',
  type: 'action',
  unsanitizedApiName: 'flag-infrastructure',
  osdkMetadata: $osdkMetadata,
};
