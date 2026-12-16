import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runCtWatchTick {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyRatio: {
      displayName: 'AnomalyRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificateCount: {
      displayName: 'CertificateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastTick: {
      displayName: 'LastTick';
      multiplicity: false;
      nullable: true;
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
    watchPeriod: {
      displayName: 'WatchPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    watchSource: {
      displayName: 'WatchSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a single ct-watch-tick cycle, fetching new certificates and updating anomaly ratios and last-tick timestamps.
   */
  export interface Params {
    readonly anomalyRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificateCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastTick?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly watchPeriod: ActionParam.PrimitiveType<'string'>;

    readonly watchSource: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a single ct-watch-tick cycle, fetching new certificates and updating anomaly ratios and last-tick timestamps.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runCtWatchTick.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runCtWatchTick.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a single ct-watch-tick cycle, fetching new certificates and updating anomaly ratios and last-tick timestamps.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [anomalyRatio]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} certificateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTick]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} watchPeriod
 * @param {ActionParam.PrimitiveType<"string">} watchSource
 */
export interface runCtWatchTick extends ActionDefinition<runCtWatchTick.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCtWatchTick';
    description: 'Executes a single ct-watch-tick cycle, fetching new certificates and updating anomaly ratios and last-tick timestamps.';
    displayName: 'Run CT Watch Tick';
    modifiedEntities: {
      CertificateTransparencyWatch: {
        created: true;
        modified: false;
      };
    };
    parameters: runCtWatchTick.ParamsDefinition;
    rid: 'ri.action.run-ct-watch-tick';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-ct-watch-tick';

    signatures: runCtWatchTick.Signatures;
  };
  apiName: 'runCtWatchTick';
  type: 'action';
  unsanitizedApiName: 'run-ct-watch-tick';
  osdkMetadata: typeof $osdkMetadata;
}

export const runCtWatchTick: runCtWatchTick = {
  apiName: 'runCtWatchTick',
  type: 'action',
  unsanitizedApiName: 'run-ct-watch-tick',
  osdkMetadata: $osdkMetadata,
};
