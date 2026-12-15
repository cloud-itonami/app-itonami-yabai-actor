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
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignType: {
      displayName: 'CampaignType';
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
    firstObserved: {
      displayName: 'FirstObserved';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isGftdRelated: {
      displayName: 'IsGftdRelated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: false;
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
   * Applies the brand-impersonation scorer per ADR-0003 to compute a campaign-level risk aggregate.
   */
  export interface Params {
    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly campaignType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstObserved?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impersonatedBrand: ActionParam.PrimitiveType<'string'>;

    readonly isGftdRelated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies the brand-impersonation scorer per ADR-0003 to compute a campaign-level risk aggregate.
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
 * Applies the brand-impersonation scorer per ADR-0003 to compute a campaign-level risk aggregate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"string">} campaignType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstObserved]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} impersonatedBrand
 * @param {ActionParam.PrimitiveType<"boolean">} [isGftdRelated]
 * @param {ActionParam.PrimitiveType<"string">} [publicationId]
 * @param {ActionParam.PrimitiveType<"integer">} sampleCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scorePhishingCampaign extends ActionDefinition<scorePhishingCampaign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scorePhishingCampaign';
    description: 'Applies the brand-impersonation scorer per ADR-0003 to compute a campaign-level risk aggregate.';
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
