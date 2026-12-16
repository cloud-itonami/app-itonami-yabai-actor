import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessMaturity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrComplianceCount: {
      displayName: 'AdrComplianceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    adrTotalCount: {
      displayName: 'AdrTotalCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    overallScore: {
      displayName: 'OverallScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    radicleMirrorSynced: {
      displayName: 'RadicleMirrorSynced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Runs the radicle fitness function to compute an overall maturity score and check ADR compliance across all tracked ADRs.
   */
  export interface Params {
    readonly adrComplianceCount: ActionParam.PrimitiveType<'integer'>;

    readonly adrTotalCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly overallScore: ActionParam.PrimitiveType<'double'>;

    readonly radicleMirrorSynced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the radicle fitness function to compute an overall maturity score and check ADR compliance across all tracked ADRs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessMaturity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessMaturity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the radicle fitness function to compute an overall maturity score and check ADR compliance across all tracked ADRs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} adrComplianceCount
 * @param {ActionParam.PrimitiveType<"integer">} [adrTotalCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} overallScore
 * @param {ActionParam.PrimitiveType<"boolean">} [radicleMirrorSynced]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessMaturity extends ActionDefinition<assessMaturity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessMaturity';
    description: 'Runs the radicle fitness function to compute an overall maturity score and check ADR compliance across all tracked ADRs.';
    displayName: 'Assess Maturity';
    modifiedEntities: {
      MaturityAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: assessMaturity.ParamsDefinition;
    rid: 'ri.action.assess-maturity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-maturity';

    signatures: assessMaturity.Signatures;
  };
  apiName: 'assessMaturity';
  type: 'action';
  unsanitizedApiName: 'assess-maturity';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessMaturity: assessMaturity = {
  apiName: 'assessMaturity',
  type: 'action',
  unsanitizedApiName: 'assess-maturity',
  osdkMetadata: $osdkMetadata,
};
