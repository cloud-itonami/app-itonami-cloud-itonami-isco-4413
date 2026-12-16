import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objDocumentBatch = defineObject({
  apiName: "DocumentBatch",
  displayName: "Document Batch",
  pluralDisplayName: "Document Batchs",
  description: "A batch of physical documents submitted for scanning, OCR staging and filing under the ISCO-08 4413 clerk workflow.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    sourceOrganization: str(),
    documentCount: int(),
    submittedAt: ts(),
    urgencyLevel: str(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScanningRobot = defineObject({
  apiName: "ScanningRobot",
  displayName: "Scanning Robot",
  pluralDisplayName: "Scanning Robots",
  description: "A physical document-scanning robot that performs page scanning, OCR staging and physical filing under governor-gated actor control.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    operationalStatus: str(),
    lastCalibration: ts(),
    isSafetyCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingActor = defineObject({
  apiName: "ProcessingActor",
  displayName: "Processing Actor",
  pluralDisplayName: "Processing Actors",
  description: "An actor that proposes document-processing actions for the governor to gate; never dispatches hardware directly.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorRole: str(),
    proposedActionCount: int(),
    lastActiveAt: ts(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentProcessingGovernor = defineObject({
  apiName: "DocumentProcessingGovernor",
  displayName: "Document Processing Governor",
  pluralDisplayName: "Document Processing Governors",
  description: "An independent governance layer that gates actor-proposed actions; high and safety-critical actions require human sign-off.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governancePolicy: str(),
    gateDecisionCount: int(),
    lastDecisionAt: ts(),
    requiresHumanSignoff: bool(),
    actorId: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record",
  pluralDisplayName: "Filing Records",
  description: "An immutable audit-ledger entry recording the physical filing of a document by the scanning robot.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    archiveLocation: str(),
    filedAt: ts(),
    ocrConfidenceScore: dbl(),
    isVerified: bool(),
    batchId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeOperator = defineObject({
  apiName: "PracticeOperator",
  displayName: "Practice Operator",
  pluralDisplayName: "Practice Operators",
  description: "The independent document-processing clerk who operates the practice, reviews governor decisions and signs off on safety-critical actions.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    iscoCode: str(),
    signoffCount: int(),
    lastSignoffAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsDocument = defineLink({
  apiName: "batchContainsDocument",
  one: {
    object: objDocumentBatch,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkRobotProcessesBatch = defineLink({
  apiName: "robotProcessesBatch",
  one: {
    object: objScanningRobot,
    metadata: {
      apiName: "processedBatches",
      displayName: "processedBatches",
      pluralDisplayName: "processedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentBatch,
    metadata: {
      apiName: "assignedRobot",
      displayName: "assignedRobot",
      pluralDisplayName: "assignedRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkActorProposesToGovernor = defineLink({
  apiName: "actorProposesToGovernor",
  one: {
    object: objProcessingActor,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentProcessingGovernor,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkGovernorGatesFiling = defineLink({
  apiName: "governorGatesFiling",
  one: {
    object: objDocumentProcessingGovernor,
    metadata: {
      apiName: "gatedFilingRecords",
      displayName: "gatedFilingRecords",
      pluralDisplayName: "gatedFilingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkOperatorSignsOffGovernor = defineLink({
  apiName: "operatorSignsOffGovernor",
  one: {
    object: objPracticeOperator,
    metadata: {
      apiName: "supervisedGovernors",
      displayName: "supervisedGovernors",
      pluralDisplayName: "supervisedGovernors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentProcessingGovernor,
    metadata: {
      apiName: "signingOperator",
      displayName: "signingOperator",
      pluralDisplayName: "signingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionSubmitDocumentBatch = defineCreateObjectAction({
  objectType: objDocumentBatch,
  apiName: "submit-document-batch",
  displayName: "Submit Document Batch",
  description: "Creates a new document batch for scanning and processing by the robot.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    sourceOrganization: reqStr(),
    documentCount: reqInt(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateProcessingAction = defineCreateObjectAction({
  objectType: objDocumentProcessingGovernor,
  apiName: "gate-processing-action",
  displayName: "Gate Processing Action",
  description: "Issues a gate decision on an actor-proposed action; safety-critical actions require human sign-off.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governancePolicy: reqStr(),
    gateDecisionCount: reqInt(),
    lastDecisionAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileScannedDocument = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "file-scanned-document",
  displayName: "File Scanned Document",
  description: "Records the physical filing of a scanned document into the archive by the robot.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    archiveLocation: reqStr(),
    filedAt: reqTs(),
    ocrConfidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignOffSafetyCritical = defineCreateObjectAction({
  objectType: objPracticeOperator,
  apiName: "sign-off-safety-critical",
  displayName: "Sign Off Safety-Critical Action",
  description: "Records a human sign-off by the practice operator on a safety-critical processing action.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    iscoCode: reqStr(),
    signoffCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateScanningRobot = defineCreateObjectAction({
  objectType: objScanningRobot,
  apiName: "calibrate-scanning-robot",
  displayName: "Calibrate Scanning Robot",
  description: "Triggers a calibration cycle for the scanning robot and updates its calibration timestamp.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    operationalStatus: reqStr(),
    lastCalibration: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
