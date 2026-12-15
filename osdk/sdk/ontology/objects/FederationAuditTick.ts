import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IbecSectorClassification } from './IbecSectorClassification.js';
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

export namespace FederationAuditTick {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isGapResolved'
    | 'parityScore'
    | 'repoSlug'
    | 'sectorId'
    | 'tickId'
    | 'tickNumber'
    | 'tickTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sectorClassifications: $SingleLinkAccessor<IbecSectorClassification>;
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
     *   display name: 'IsGapResolved'
     */
    readonly isGapResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParityScore'
     */
    readonly parityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepoSlug'
     */
    readonly repoSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorId'
     */
    readonly sectorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TickId'
     */
    readonly tickId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TickNumber'
     */
    readonly tickNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TickTimestamp'
     */
    readonly tickTimestamp: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FederationAuditTick, FederationAuditTick.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FederationAuditTick.Props = keyof FederationAuditTick.Props,
  > = $Osdk.Instance<FederationAuditTick, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FederationAuditTick.Props = keyof FederationAuditTick.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FederationAuditTick extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FederationAuditTick';
  primaryKeyApiName: 'tickId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FederationAuditTick.ObjectSet;
    props: FederationAuditTick.Props;
    linksType: FederationAuditTick.Links;
    strictProps: FederationAuditTick.StrictProps;
    requiredProps: 'tickId';
    apiName: 'FederationAuditTick';
    description: 'An audit tick entry in the cloud-itonami compliance-fact federation ledger tracking cross-repo consistency.';
    displayName: 'Federation Audit Tick';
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
      sectorClassifications: $ObjectMetadata.Link<IbecSectorClassification, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tickId';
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
       *   display name: 'IsGapResolved'
       */
      isGapResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParityScore'
       */
      parityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoSlug'
       */
      repoSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorId'
       */
      sectorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickId'
       */
      tickId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickNumber'
       */
      tickNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickTimestamp'
       */
      tickTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.FederationAuditTick';
    status: 'ACTIVE';
    titleProperty: 'tickId';
    type: 'object';
    visibility: undefined;
  };
}

export const FederationAuditTick = {
  type: 'object',
  apiName: 'FederationAuditTick',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tickId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FederationAuditTick',
  },
} satisfies FederationAuditTick & { internalDoNotUseMetadata: { rid: string } } as FederationAuditTick;
