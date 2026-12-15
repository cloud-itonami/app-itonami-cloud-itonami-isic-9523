import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateShopGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEnforcing: {
      displayName: 'IsEnforcing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxConcurrentRepairs: {
      displayName: 'MaxConcurrentRepairs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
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
   * Updates the governance policy version and enforcement settings on the ShopGovernor, triggering an audit ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly isEnforcing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxConcurrentRepairs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the governance policy version and enforcement settings on the ShopGovernor, triggering an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateShopGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateShopGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the governance policy version and enforcement settings on the ShopGovernor, triggering an audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforcing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} [maxConcurrentRepairs]
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateShopGovernorPolicy extends ActionDefinition<updateShopGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateShopGovernorPolicy';
    description: 'Updates the governance policy version and enforcement settings on the ShopGovernor, triggering an audit ledger entry.';
    displayName: 'Update Shop Governor Policy';
    modifiedEntities: {
      ShopGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: updateShopGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.update-shop-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-shop-governor-policy';

    signatures: updateShopGovernorPolicy.Signatures;
  };
  apiName: 'updateShopGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'update-shop-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateShopGovernorPolicy: updateShopGovernorPolicy = {
  apiName: 'updateShopGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'update-shop-governor-policy',
  osdkMetadata: $osdkMetadata,
};
