import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFederationTick {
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
    isGapResolved: {
      displayName: 'IsGapResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parityScore: {
      displayName: 'ParityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repoSlug: {
      displayName: 'RepoSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorId: {
      displayName: 'SectorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tickId: {
      displayName: 'TickId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tickNumber: {
      displayName: 'TickNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    tickTimestamp: {
      displayName: 'TickTimestamp';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Log a new audit tick in the compliance-fact federation ledger with parity scoring.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGapResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repoSlug: ActionParam.PrimitiveType<'string'>;

    readonly sectorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tickId: ActionParam.PrimitiveType<'string'>;

    readonly tickNumber: ActionParam.PrimitiveType<'integer'>;

    readonly tickTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new audit tick in the compliance-fact federation ledger with parity scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFederationTick.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFederationTick.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new audit tick in the compliance-fact federation ledger with parity scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGapResolved]
 * @param {ActionParam.PrimitiveType<"double">} [parityScore]
 * @param {ActionParam.PrimitiveType<"string">} repoSlug
 * @param {ActionParam.PrimitiveType<"string">} [sectorId]
 * @param {ActionParam.PrimitiveType<"string">} tickId
 * @param {ActionParam.PrimitiveType<"integer">} tickNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} tickTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFederationTick extends ActionDefinition<recordFederationTick.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFederationTick';
    description: 'Log a new audit tick in the compliance-fact federation ledger with parity scoring.';
    displayName: 'Record Federation Audit Tick';
    modifiedEntities: {
      FederationAuditTick: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFederationTick.ParamsDefinition;
    rid: 'ri.action.record-federation-tick';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-federation-tick';

    signatures: recordFederationTick.Signatures;
  };
  apiName: 'recordFederationTick';
  type: 'action';
  unsanitizedApiName: 'record-federation-tick';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFederationTick: recordFederationTick = {
  apiName: 'recordFederationTick',
  type: 'action',
  unsanitizedApiName: 'record-federation-tick',
  osdkMetadata: $osdkMetadata,
};
