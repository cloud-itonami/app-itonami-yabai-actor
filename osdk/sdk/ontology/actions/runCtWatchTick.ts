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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feedName: {
      displayName: 'FeedName';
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
    isWorldwide: {
      displayName: 'IsWorldwide';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTick: {
      displayName: 'LastTick';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    watchId: {
      displayName: 'WatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    watchWindow: {
      displayName: 'WatchWindow';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a single polling tick against the specified CT feed, updating certificateCount and lastTick.
   */
  export interface Params {
    readonly certificateCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWorldwide?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTick?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly watchId: ActionParam.PrimitiveType<'string'>;

    readonly watchWindow: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a single polling tick against the specified CT feed, updating certificateCount and lastTick.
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
 * Triggers a single polling tick against the specified CT feed, updating certificateCount and lastTick.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} certificateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWorldwide]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTick]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} watchId
 * @param {ActionParam.PrimitiveType<"string">} watchWindow
 */
export interface runCtWatchTick extends ActionDefinition<runCtWatchTick.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCtWatchTick';
    description: 'Triggers a single polling tick against the specified CT feed, updating certificateCount and lastTick.';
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
