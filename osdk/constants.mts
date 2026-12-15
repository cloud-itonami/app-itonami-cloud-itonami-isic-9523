export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9523" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-952-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.footwearleatherrepair" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9523" as const;
export const ONTOLOGY_DISPLAY_NAME = "Footwear & Leather Goods Repair Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 9523 repair operations covering item intake, regulatory assessment, safety screening, brand-authenticity verification, repair execution, and item return." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/footwear-leather-repair-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairItem": "entityId",
  "RegulatoryAssessment": "entityId",
  "RepairPhase": "entityId",
  "RepairOperator": "entityId",
  "ReturnRecord": "entityId",
  "ShopGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-repair-item": {
    "objectType": "RepairItem",
    "primaryKey": "entityId"
  },
  "initiate-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "advance-repair-phase": {
    "objectType": "RepairPhase",
    "primaryKey": "entityId"
  },
  "assign-repair-operator": {
    "objectType": "RepairOperator",
    "primaryKey": "entityId"
  },
  "process-item-return": {
    "objectType": "ReturnRecord",
    "primaryKey": "entityId"
  },
  "update-shop-governor-policy": {
    "objectType": "ShopGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
