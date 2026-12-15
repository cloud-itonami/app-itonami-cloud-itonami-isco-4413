import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateScanningRobot {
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
    isSafetyCertified: {
      displayName: 'IsSafetyCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotModel: {
      displayName: 'RobotModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Triggers a calibration cycle for the scanning robot and updates its calibration timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibration: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationalStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a calibration cycle for the scanning robot and updates its calibration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateScanningRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateScanningRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a calibration cycle for the scanning robot and updates its calibration timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibration
 * @param {ActionParam.PrimitiveType<"string">} operationalStatus
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateScanningRobot extends ActionDefinition<calibrateScanningRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateScanningRobot';
    description: 'Triggers a calibration cycle for the scanning robot and updates its calibration timestamp.';
    displayName: 'Calibrate Scanning Robot';
    modifiedEntities: {
      ScanningRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateScanningRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-scanning-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-scanning-robot';

    signatures: calibrateScanningRobot.Signatures;
  };
  apiName: 'calibrateScanningRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-scanning-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateScanningRobot: calibrateScanningRobot = {
  apiName: 'calibrateScanningRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-scanning-robot',
  osdkMetadata: $osdkMetadata,
};
