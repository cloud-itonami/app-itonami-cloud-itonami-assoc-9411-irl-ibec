import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IbecRuleRecord } from './IbecRuleRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ComplianceProvenanceEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'provenanceId'
    | 'ruleId'
    | 'sourceUrl'
    | 'tickNumber'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationLevel'
    | 'verifiedDate';

  export interface Links {
    readonly rules: $SingleLinkAccessor<IbecRuleRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceId'
     */
    readonly provenanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TickNumber'
     */
    readonly tickNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationLevel'
     */
    readonly verificationLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedDate'
     */
    readonly verifiedDate: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ComplianceProvenanceEntry, ComplianceProvenanceEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceProvenanceEntry.Props = keyof ComplianceProvenanceEntry.Props,
  > = $Osdk.Instance<ComplianceProvenanceEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceProvenanceEntry.Props = keyof ComplianceProvenanceEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceProvenanceEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceProvenanceEntry';
  primaryKeyApiName: 'provenanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceProvenanceEntry.ObjectSet;
    props: ComplianceProvenanceEntry.Props;
    linksType: ComplianceProvenanceEntry.Links;
    strictProps: ComplianceProvenanceEntry.StrictProps;
    requiredProps: 'provenanceId';
    apiName: 'ComplianceProvenanceEntry';
    description: 'An audit-ledger entry recording the verification status and source URL for a fact or rule.';
    displayName: 'Provenance Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      rules: $ObjectMetadata.Link<IbecRuleRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'provenanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceId'
       */
      provenanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickNumber'
       */
      tickNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationLevel'
       */
      verificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedDate'
       */
      verifiedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.ComplianceProvenanceEntry';
    status: 'ACTIVE';
    titleProperty: 'provenanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceProvenanceEntry = {
  type: 'object',
  apiName: 'ComplianceProvenanceEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'provenanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceProvenanceEntry',
  },
} satisfies ComplianceProvenanceEntry & { internalDoNotUseMetadata: { rid: string } } as ComplianceProvenanceEntry;
