import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignRepairOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeSince: {
      displayName: 'ActiveSince';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specializations: {
      displayName: 'Specializations';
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
   * Links a qualified RepairOperator to a RepairItem based on certification level and specialization matching.
   */
  export interface Params {
    readonly activeSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly specializations?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a qualified RepairOperator to a RepairItem based on certification level and specialization matching.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignRepairOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignRepairOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a qualified RepairOperator to a RepairItem based on certification level and specialization matching.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeSince]
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"string">} [specializations]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignRepairOperator extends ActionDefinition<assignRepairOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignRepairOperator';
    description: 'Links a qualified RepairOperator to a RepairItem based on certification level and specialization matching.';
    displayName: 'Assign Repair Operator';
    modifiedEntities: {
      RepairOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: assignRepairOperator.ParamsDefinition;
    rid: 'ri.action.assign-repair-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-repair-operator';

    signatures: assignRepairOperator.Signatures;
  };
  apiName: 'assignRepairOperator';
  type: 'action';
  unsanitizedApiName: 'assign-repair-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignRepairOperator: assignRepairOperator = {
  apiName: 'assignRepairOperator',
  type: 'action',
  unsanitizedApiName: 'assign-repair-operator',
  osdkMetadata: $osdkMetadata,
};
