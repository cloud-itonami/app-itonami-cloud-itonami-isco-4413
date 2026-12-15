import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DocumentBatch } from './DocumentBatch.js';
import type { DocumentProcessingGovernor } from './DocumentProcessingGovernor.js';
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

export namespace FilingRecord {
  export type PropertyKeys =
    | 'archiveLocation'
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filedAt'
    | 'filingId'
    | 'governanceStatus'
    | 'governorId'
    | 'isVerified'
    | 'ocrConfidenceScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingGovernor: $SingleLinkAccessor<DocumentProcessingGovernor>;
    readonly parentBatch: $SingleLinkAccessor<DocumentBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArchiveLocation'
     */
    readonly archiveLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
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
     *   display name: 'FiledAt'
     */
    readonly filedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingId'
     */
    readonly filingId: $PropType['string'];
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
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OcrConfidenceScore'
     */
    readonly ocrConfidenceScore: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FilingRecord, FilingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingRecord.Props = keyof FilingRecord.Props,
  > = $Osdk.Instance<FilingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingRecord.Props = keyof FilingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FilingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FilingRecord';
  primaryKeyApiName: 'filingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FilingRecord.ObjectSet;
    props: FilingRecord.Props;
    linksType: FilingRecord.Links;
    strictProps: FilingRecord.StrictProps;
    requiredProps: 'filingId';
    apiName: 'FilingRecord';
    description: 'An immutable audit-ledger entry recording the physical filing of a document by the scanning robot.';
    displayName: 'Filing Record';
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
      governingGovernor: $ObjectMetadata.Link<DocumentProcessingGovernor, false>;
      parentBatch: $ObjectMetadata.Link<DocumentBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'filingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArchiveLocation'
       */
      archiveLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FiledAt'
       */
      filedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingId'
       */
      filingId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OcrConfidenceScore'
       */
      ocrConfidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FilingRecord';
    status: 'ACTIVE';
    titleProperty: 'filingId';
    type: 'object';
    visibility: undefined;
  };
}

export const FilingRecord = {
  type: 'object',
  apiName: 'FilingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'filingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FilingRecord',
  },
} satisfies FilingRecord & { internalDoNotUseMetadata: { rid: string } } as FilingRecord;
