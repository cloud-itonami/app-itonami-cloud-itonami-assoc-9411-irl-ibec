import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Assoc9411IrlIbecConceptNode } from './Assoc9411IrlIbecConceptNode.js';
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

export namespace Assoc9411IrlIbecCrosswalkEdge {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'conceptNodeId'
    | 'createdAt'
    | 'crosswalkEdgeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'mappingRelation'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'targetConceptCode'
    | 'targetSchemeCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceConcept: $SingleLinkAccessor<Assoc9411IrlIbecConceptNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConceptNodeId'
     */
    readonly conceptNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrosswalkEdgeId'
     */
    readonly crosswalkEdgeId: $PropType['string'];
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
     *   display name: 'MappingRelation'
     */
    readonly mappingRelation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetConceptCode'
     */
    readonly targetConceptCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetSchemeCode'
     */
    readonly targetSchemeCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<
    Assoc9411IrlIbecCrosswalkEdge,
    Assoc9411IrlIbecCrosswalkEdge.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Assoc9411IrlIbecCrosswalkEdge.Props = keyof Assoc9411IrlIbecCrosswalkEdge.Props,
  > = $Osdk.Instance<Assoc9411IrlIbecCrosswalkEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Assoc9411IrlIbecCrosswalkEdge.Props = keyof Assoc9411IrlIbecCrosswalkEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Assoc9411IrlIbecCrosswalkEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Assoc9411IrlIbecCrosswalkEdge';
  primaryKeyApiName: 'crosswalkEdgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Assoc9411IrlIbecCrosswalkEdge.ObjectSet;
    props: Assoc9411IrlIbecCrosswalkEdge.Props;
    linksType: Assoc9411IrlIbecCrosswalkEdge.Links;
    strictProps: Assoc9411IrlIbecCrosswalkEdge.StrictProps;
    requiredProps: 'crosswalkEdgeId';
    apiName: 'Assoc9411IrlIbecCrosswalkEdge';
    description: 'Deterministic typed crosswalk link connecting ASSOC-9411-IRL-IBEC concepts to external registries.';
    displayName: 'ASSOC-9411-IRL-IBEC Crosswalk Edge';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      sourceConcept: $ObjectMetadata.Link<Assoc9411IrlIbecConceptNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'crosswalkEdgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConceptNodeId'
       */
      conceptNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrosswalkEdgeId'
       */
      crosswalkEdgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'MappingRelation'
       */
      mappingRelation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetConceptCode'
       */
      targetConceptCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetSchemeCode'
       */
      targetSchemeCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Assoc9411IrlIbecCrosswalkEdge';
    status: 'ACTIVE';
    titleProperty: 'crosswalkEdgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const Assoc9411IrlIbecCrosswalkEdge = {
  type: 'object',
  apiName: 'Assoc9411IrlIbecCrosswalkEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'crosswalkEdgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Assoc9411IrlIbecCrosswalkEdge',
  },
} satisfies Assoc9411IrlIbecCrosswalkEdge & {
  internalDoNotUseMetadata: { rid: string };
} as Assoc9411IrlIbecCrosswalkEdge;
