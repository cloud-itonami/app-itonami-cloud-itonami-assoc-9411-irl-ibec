import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyProvenanceEntry {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceId: {
      displayName: 'ProvenanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tickNumber: {
      displayName: 'TickNumber';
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
    verificationLevel: {
      displayName: 'VerificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedDate: {
      displayName: 'VerifiedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Mark a provenance entry as fully verified and update the verification level.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceId: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly tickNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly verifiedDate: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a provenance entry as fully verified and update the verification level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyProvenanceEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyProvenanceEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a provenance entry as fully verified and update the verification level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} provenanceId
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"integer">} [tickNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedDate
 */
export interface verifyProvenanceEntry extends ActionDefinition<verifyProvenanceEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyProvenanceEntry';
    description: 'Mark a provenance entry as fully verified and update the verification level.';
    displayName: 'Verify Provenance Entry';
    modifiedEntities: {
      ComplianceProvenanceEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyProvenanceEntry.ParamsDefinition;
    rid: 'ri.action.verify-provenance-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-provenance-entry';

    signatures: verifyProvenanceEntry.Signatures;
  };
  apiName: 'verifyProvenanceEntry';
  type: 'action';
  unsanitizedApiName: 'verify-provenance-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyProvenanceEntry: verifyProvenanceEntry = {
  apiName: 'verifyProvenanceEntry',
  type: 'action',
  unsanitizedApiName: 'verify-provenance-entry',
  osdkMetadata: $osdkMetadata,
};
