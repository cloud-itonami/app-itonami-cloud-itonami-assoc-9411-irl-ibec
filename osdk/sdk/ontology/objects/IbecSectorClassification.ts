import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IbecRuleRecord } from './IbecRuleRecord.js';
import type { FederationAuditTick } from './FederationAuditTick.js';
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

export namespace IbecSectorClassification {
  export type PropertyKeys =
    | 'classificationDepth'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCurrentVersion'
    | 'isicCode'
    | 'parentSectorId'
    | 'ruleId'
    | 'sectorId'
    | 'sectorLabel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditTick: FederationAuditTick.ObjectSet;
    readonly rules: $SingleLinkAccessor<IbecRuleRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClassificationDepth'
     */
    readonly classificationDepth: $PropType['integer'] | undefined;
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
     *   display name: 'IsCurrentVersion'
     */
    readonly isCurrentVersion: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentSectorId'
     */
    readonly parentSectorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorId'
     */
    readonly sectorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SectorLabel'
     */
    readonly sectorLabel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IbecSectorClassification, IbecSectorClassification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IbecSectorClassification.Props = keyof IbecSectorClassification.Props,
  > = $Osdk.Instance<IbecSectorClassification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IbecSectorClassification.Props = keyof IbecSectorClassification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IbecSectorClassification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IbecSectorClassification';
  primaryKeyApiName: 'sectorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IbecSectorClassification.ObjectSet;
    props: IbecSectorClassification.Props;
    linksType: IbecSectorClassification.Links;
    strictProps: IbecSectorClassification.StrictProps;
    requiredProps: 'sectorId';
    apiName: 'IbecSectorClassification';
    description: 'An ISIC-based sector classification used to categorize member organizations and rules.';
    displayName: 'Sector Classification';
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
      auditTick: $ObjectMetadata.Link<FederationAuditTick, true>;
      rules: $ObjectMetadata.Link<IbecRuleRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sectorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClassificationDepth'
       */
      classificationDepth: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsCurrentVersion'
       */
      isCurrentVersion: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentSectorId'
       */
      parentSectorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorId'
       */
      sectorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorLabel'
       */
      sectorLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.IbecSectorClassification';
    status: 'ACTIVE';
    titleProperty: 'sectorId';
    type: 'object';
    visibility: undefined;
  };
}

export const IbecSectorClassification = {
  type: 'object',
  apiName: 'IbecSectorClassification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sectorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IbecSectorClassification',
  },
} satisfies IbecSectorClassification & { internalDoNotUseMetadata: { rid: string } } as IbecSectorClassification;
