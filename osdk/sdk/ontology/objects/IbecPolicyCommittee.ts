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

export namespace IbecPolicyCommittee {
  export type PropertyKeys =
    | 'committeeId'
    | 'committeeName'
    | 'convenedDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'focusArea'
    | 'governanceStatus'
    | 'isConvening'
    | 'memberCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly overseenRules: IbecRuleRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommitteeId'
     */
    readonly committeeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommitteeName'
     */
    readonly committeeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConvenedDate'
     */
    readonly convenedDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'FocusArea'
     */
    readonly focusArea: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConvening'
     */
    readonly isConvening: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IbecPolicyCommittee, IbecPolicyCommittee.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IbecPolicyCommittee.Props = keyof IbecPolicyCommittee.Props,
  > = $Osdk.Instance<IbecPolicyCommittee, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IbecPolicyCommittee.Props = keyof IbecPolicyCommittee.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IbecPolicyCommittee extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IbecPolicyCommittee';
  primaryKeyApiName: 'committeeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IbecPolicyCommittee.ObjectSet;
    props: IbecPolicyCommittee.Props;
    linksType: IbecPolicyCommittee.Links;
    strictProps: IbecPolicyCommittee.StrictProps;
    requiredProps: 'committeeId';
    apiName: 'IbecPolicyCommittee';
    description: 'A committee within Ibec responsible for developing or overseeing a set of industry rules.';
    displayName: 'Policy Committee';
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
      overseenRules: $ObjectMetadata.Link<IbecRuleRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'committeeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommitteeId'
       */
      committeeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitteeName'
       */
      committeeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConvenedDate'
       */
      convenedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FocusArea'
       */
      focusArea: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConvening'
       */
      isConvening: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.IbecPolicyCommittee';
    status: 'ACTIVE';
    titleProperty: 'committeeId';
    type: 'object';
    visibility: undefined;
  };
}

export const IbecPolicyCommittee = {
  type: 'object',
  apiName: 'IbecPolicyCommittee',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'committeeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IbecPolicyCommittee',
  },
} satisfies IbecPolicyCommittee & { internalDoNotUseMetadata: { rid: string } } as IbecPolicyCommittee;
