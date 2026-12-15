import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessingActor } from './ProcessingActor.js';
import type { FilingRecord } from './FilingRecord.js';
import type { PracticeOperator } from './PracticeOperator.js';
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

export namespace DocumentProcessingGovernor {
  export type PropertyKeys =
    | 'actorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateDecisionCount'
    | 'governancePolicy'
    | 'governanceStatus'
    | 'governorId'
    | 'lastDecisionAt'
    | 'operatorId'
    | 'requiresHumanSignoff'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gatedFilingRecords: FilingRecord.ObjectSet;
    readonly proposingActor: $SingleLinkAccessor<ProcessingActor>;
    readonly signingOperator: $SingleLinkAccessor<PracticeOperator>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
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
     *   display name: 'GateDecisionCount'
     */
    readonly gateDecisionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernancePolicy'
     */
    readonly governancePolicy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LastDecisionAt'
     */
    readonly lastDecisionAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHumanSignoff'
     */
    readonly requiresHumanSignoff: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DocumentProcessingGovernor, DocumentProcessingGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DocumentProcessingGovernor.Props = keyof DocumentProcessingGovernor.Props,
  > = $Osdk.Instance<DocumentProcessingGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DocumentProcessingGovernor.Props = keyof DocumentProcessingGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DocumentProcessingGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DocumentProcessingGovernor';
  primaryKeyApiName: 'governorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DocumentProcessingGovernor.ObjectSet;
    props: DocumentProcessingGovernor.Props;
    linksType: DocumentProcessingGovernor.Links;
    strictProps: DocumentProcessingGovernor.StrictProps;
    requiredProps: 'governorId';
    apiName: 'DocumentProcessingGovernor';
    description: 'An independent governance layer that gates actor-proposed actions; high and safety-critical actions require human sign-off.';
    displayName: 'Document Processing Governor';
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
      gatedFilingRecords: $ObjectMetadata.Link<FilingRecord, true>;
      proposingActor: $ObjectMetadata.Link<ProcessingActor, false>;
      signingOperator: $ObjectMetadata.Link<PracticeOperator, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateDecisionCount'
       */
      gateDecisionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernancePolicy'
       */
      governancePolicy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastDecisionAt'
       */
      lastDecisionAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHumanSignoff'
       */
      requiresHumanSignoff: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.DocumentProcessingGovernor';
    status: 'ACTIVE';
    titleProperty: 'governorId';
    type: 'object';
    visibility: undefined;
  };
}

export const DocumentProcessingGovernor = {
  type: 'object',
  apiName: 'DocumentProcessingGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DocumentProcessingGovernor',
  },
} satisfies DocumentProcessingGovernor & { internalDoNotUseMetadata: { rid: string } } as DocumentProcessingGovernor;
