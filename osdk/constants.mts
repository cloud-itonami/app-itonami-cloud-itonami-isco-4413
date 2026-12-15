export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4413" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-441-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.documentprocessingisco4413" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4413" as const;
export const ONTOLOGY_DISPLAY_NAME = "Document Processing Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent document-processing clerk practice where a scanning robot performs page scanning, OCR staging and physical filing under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/document-processing-isco-4413-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DocumentBatch": "batchId",
  "ScanningRobot": "robotId",
  "ProcessingActor": "actorId",
  "DocumentProcessingGovernor": "governorId",
  "FilingRecord": "filingId",
  "PracticeOperator": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "submit-document-batch": {
    "objectType": "DocumentBatch",
    "primaryKey": "batchId"
  },
  "gate-processing-action": {
    "objectType": "DocumentProcessingGovernor",
    "primaryKey": "governorId"
  },
  "file-scanned-document": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "sign-off-safety-critical": {
    "objectType": "PracticeOperator",
    "primaryKey": "operatorId"
  },
  "calibrate-scanning-robot": {
    "objectType": "ScanningRobot",
    "primaryKey": "robotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
