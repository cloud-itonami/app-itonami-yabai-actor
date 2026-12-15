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
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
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
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maturityScore: {
      displayName: 'MaturityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    radicleMirrorStatus: {
      displayName: 'RadicleMirrorStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetEntityId: {
      displayName: 'TargetEntityId';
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
   * Runs the maturity fitness function against a tracked entity and records the radicle-mirror alignment status.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maturityScore: ActionParam.PrimitiveType<'double'>;

    readonly radicleMirrorStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetEntityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the maturity fitness function against a tracked entity and records the radicle-mirror alignment status.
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
 * Runs the maturity fitness function against a tracked entity and records the radicle-mirror alignment status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassing]
 * @param {ActionParam.PrimitiveType<"double">} maturityScore
 * @param {ActionParam.PrimitiveType<"string">} [radicleMirrorStatus]
 * @param {ActionParam.PrimitiveType<"string">} targetEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessMaturity extends ActionDefinition<assessMaturity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessMaturity';
    description: 'Runs the maturity fitness function against a tracked entity and records the radicle-mirror alignment status.';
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
