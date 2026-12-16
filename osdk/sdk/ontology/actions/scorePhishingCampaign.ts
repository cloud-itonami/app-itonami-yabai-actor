import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scorePhishingCampaign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignEnd: {
      displayName: 'CampaignEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    campaignName: {
      displayName: 'CampaignName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignStart: {
      displayName: 'CampaignStart';
      multiplicity: false;
      nullable: true;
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
    deliveryChannel: {
      displayName: 'DeliveryChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    impersonatedBrand: {
      displayName: 'ImpersonatedBrand';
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
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Recalculates the severity level and confidence of a phishing campaign using brand-impersonation scorer ADR-0003.
   */
  export interface Params {
    readonly campaignEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly campaignName: ActionParam.PrimitiveType<'string'>;

    readonly campaignStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryChannel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impersonatedBrand: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the severity level and confidence of a phishing campaign using brand-impersonation scorer ADR-0003.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scorePhishingCampaign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scorePhishingCampaign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the severity level and confidence of a phishing campaign using brand-impersonation scorer ADR-0003.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [campaignEnd]
 * @param {ActionParam.PrimitiveType<"string">} campaignName
 * @param {ActionParam.PrimitiveType<"timestamp">} [campaignStart]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryChannel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} impersonatedBrand
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [severityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scorePhishingCampaign extends ActionDefinition<scorePhishingCampaign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scorePhishingCampaign';
    description: 'Recalculates the severity level and confidence of a phishing campaign using brand-impersonation scorer ADR-0003.';
    displayName: 'Score Phishing Campaign';
    modifiedEntities: {
      PhishingCampaign: {
        created: true;
        modified: false;
      };
    };
    parameters: scorePhishingCampaign.ParamsDefinition;
    rid: 'ri.action.score-phishing-campaign';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-phishing-campaign';

    signatures: scorePhishingCampaign.Signatures;
  };
  apiName: 'scorePhishingCampaign';
  type: 'action';
  unsanitizedApiName: 'score-phishing-campaign';
  osdkMetadata: typeof $osdkMetadata;
}

export const scorePhishingCampaign: scorePhishingCampaign = {
  apiName: 'scorePhishingCampaign',
  type: 'action',
  unsanitizedApiName: 'score-phishing-campaign',
  osdkMetadata: $osdkMetadata,
};
