import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace processItemReturn {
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
    postRepairAuthenticityScreen: {
      displayName: 'PostRepairAuthenticityScreen';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postRepairSafetyScreen: {
      displayName: 'PostRepairSafetyScreen';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnId: {
      displayName: 'ReturnId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnNotes: {
      displayName: 'ReturnNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    returnTimestamp: {
      displayName: 'ReturnTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalRepairCost: {
      displayName: 'TotalRepairCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Creates a ReturnRecord after post-repair safety and brand-authenticity screening, finalizing the repair lifecycle and recording total cost.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly postRepairAuthenticityScreen?: ActionParam.PrimitiveType<'string'> | null;

    readonly postRepairSafetyScreen: ActionParam.PrimitiveType<'string'>;

    readonly returnId: ActionParam.PrimitiveType<'string'>;

    readonly returnNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly returnTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalRepairCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a ReturnRecord after post-repair safety and brand-authenticity screening, finalizing the repair lifecycle and recording total cost.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: processItemReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<processItemReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a ReturnRecord after post-repair safety and brand-authenticity screening, finalizing the repair lifecycle and recording total cost.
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
 * @param {ActionParam.PrimitiveType<"string">} [postRepairAuthenticityScreen]
 * @param {ActionParam.PrimitiveType<"string">} postRepairSafetyScreen
 * @param {ActionParam.PrimitiveType<"string">} returnId
 * @param {ActionParam.PrimitiveType<"string">} [returnNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} returnTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [totalRepairCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface processItemReturn extends ActionDefinition<processItemReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'processItemReturn';
    description: 'Creates a ReturnRecord after post-repair safety and brand-authenticity screening, finalizing the repair lifecycle and recording total cost.';
    displayName: 'Process Item Return';
    modifiedEntities: {
      ReturnRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: processItemReturn.ParamsDefinition;
    rid: 'ri.action.process-item-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'process-item-return';

    signatures: processItemReturn.Signatures;
  };
  apiName: 'processItemReturn';
  type: 'action';
  unsanitizedApiName: 'process-item-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const processItemReturn: processItemReturn = {
  apiName: 'processItemReturn',
  type: 'action',
  unsanitizedApiName: 'process-item-return',
  osdkMetadata: $osdkMetadata,
};
