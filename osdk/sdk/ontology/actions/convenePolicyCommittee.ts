import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace convenePolicyCommittee {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    committeeId: {
      displayName: 'CommitteeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    committeeName: {
      displayName: 'CommitteeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    convenedDate: {
      displayName: 'ConvenedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    focusArea: {
      displayName: 'FocusArea';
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
    isConvening: {
      displayName: 'IsConvening';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberCount: {
      displayName: 'MemberCount';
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
   * Create and activate a new policy committee with a defined focus area.
   */
  export interface Params {
    readonly committeeId: ActionParam.PrimitiveType<'string'>;

    readonly committeeName: ActionParam.PrimitiveType<'string'>;

    readonly convenedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly focusArea: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConvening?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and activate a new policy committee with a defined focus area.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: convenePolicyCommittee.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<convenePolicyCommittee.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and activate a new policy committee with a defined focus area.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} committeeId
 * @param {ActionParam.PrimitiveType<"string">} committeeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [convenedDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} focusArea
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConvening]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface convenePolicyCommittee extends ActionDefinition<convenePolicyCommittee.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'convenePolicyCommittee';
    description: 'Create and activate a new policy committee with a defined focus area.';
    displayName: 'Convene Policy Committee';
    modifiedEntities: {
      IbecPolicyCommittee: {
        created: true;
        modified: false;
      };
    };
    parameters: convenePolicyCommittee.ParamsDefinition;
    rid: 'ri.action.convene-policy-committee';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'convene-policy-committee';

    signatures: convenePolicyCommittee.Signatures;
  };
  apiName: 'convenePolicyCommittee';
  type: 'action';
  unsanitizedApiName: 'convene-policy-committee';
  osdkMetadata: typeof $osdkMetadata;
}

export const convenePolicyCommittee: convenePolicyCommittee = {
  apiName: 'convenePolicyCommittee',
  type: 'action',
  unsanitizedApiName: 'convene-policy-committee',
  osdkMetadata: $osdkMetadata,
};
