import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRepairItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brand: {
      displayName: 'Brand';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conditionNotes: {
      displayName: 'ConditionNotes';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    itemId: {
      displayName: 'ItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemType: {
      displayName: 'ItemType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    material: {
      displayName: 'Material';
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
   * Creates a new RepairItem record when an item is physically received at the shop, capturing material, brand, and condition data.
   */
  export interface Params {
    readonly brand?: ActionParam.PrimitiveType<'string'> | null;

    readonly conditionNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly itemId: ActionParam.PrimitiveType<'string'>;

    readonly itemType: ActionParam.PrimitiveType<'string'>;

    readonly material: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new RepairItem record when an item is physically received at the shop, capturing material, brand, and condition data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRepairItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRepairItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new RepairItem record when an item is physically received at the shop, capturing material, brand, and condition data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [brand]
 * @param {ActionParam.PrimitiveType<"string">} [conditionNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} itemId
 * @param {ActionParam.PrimitiveType<"string">} itemType
 * @param {ActionParam.PrimitiveType<"string">} material
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRepairItem extends ActionDefinition<registerRepairItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRepairItem';
    description: 'Creates a new RepairItem record when an item is physically received at the shop, capturing material, brand, and condition data.';
    displayName: 'Register Repair Item';
    modifiedEntities: {
      RepairItem: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRepairItem.ParamsDefinition;
    rid: 'ri.action.register-repair-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-repair-item';

    signatures: registerRepairItem.Signatures;
  };
  apiName: 'registerRepairItem';
  type: 'action';
  unsanitizedApiName: 'register-repair-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRepairItem: registerRepairItem = {
  apiName: 'registerRepairItem',
  type: 'action',
  unsanitizedApiName: 'register-repair-item',
  osdkMetadata: $osdkMetadata,
};
