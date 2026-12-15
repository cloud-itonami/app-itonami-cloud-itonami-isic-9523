import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9523 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRepairItem = defineObject({
  apiName: "RepairItem",
  displayName: "Repair Item",
  pluralDisplayName: "Repair Items",
  description: "A footwear or leather goods item submitted for repair, tracked from intake through completion and return.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemId: str(),
    itemType: str(),
    material: str(),
    brand: str(),
    intakeTimestamp: ts(),
    conditionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction consumer-product-safety and brand-authenticity regulatory evaluation for a repair item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdiction: str(),
    safetyRating: str(),
    authenticityRating: str(),
    assessmentTimestamp: ts(),
    regulatoryNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairPhase = defineObject({
  apiName: "RepairPhase",
  displayName: "Repair Phase",
  pluralDisplayName: "Repair Phases",
  description: "A discrete phase in the repair workflow (diagnosis, disassembly, repair, finishing, quality-check) with state tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isCompleted: bool(),
    durationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperator = defineObject({
  apiName: "RepairOperator",
  displayName: "Repair Operator",
  pluralDisplayName: "Repair Operators",
  description: "A qualified operator or technician who performs repair work on items within the shop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    specializations: str(),
    activeSince: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReturnRecord = defineObject({
  apiName: "ReturnRecord",
  displayName: "Return Record",
  pluralDisplayName: "Return Records",
  description: "Record of a repaired item being returned to the submitter, including post-repair safety and authenticity screening results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    returnId: str(),
    returnTimestamp: ts(),
    postRepairSafetyScreen: str(),
    postRepairAuthenticityScreen: str(),
    returnNotes: str(),
    totalRepairCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopGovernor = defineObject({
  apiName: "ShopGovernor",
  displayName: "Shop Governor",
  pluralDisplayName: "Shop Governors",
  description: "The governance entity that oversees repair operations, enforces phase transitions, and maintains the audit ledger for the shop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    governorName: str(),
    policyVersion: str(),
    lastAuditTimestamp: ts(),
    isEnforcing: bool(),
    maxConcurrentRepairs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasRegulatoryAssessment = defineLink({
  apiName: "hasRegulatoryAssessment",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "repairItem",
      displayName: "repairItem",
      pluralDisplayName: "repairItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasRepairPhase = defineLink({
  apiName: "hasRepairPhase",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "repairPhases",
      displayName: "repairPhases",
      pluralDisplayName: "repairPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairPhase,
    metadata: {
      apiName: "repairItem",
      displayName: "repairItem",
      pluralDisplayName: "repairItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedToOperator = defineLink({
  apiName: "assignedToOperator",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "assignedItems",
      displayName: "assignedItems",
      pluralDisplayName: "assignedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOperator,
    metadata: {
      apiName: "assignedOperator",
      displayName: "assignedOperator",
      pluralDisplayName: "assignedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasReturnRecord = defineLink({
  apiName: "hasReturnRecord",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "returnRecords",
      displayName: "returnRecords",
      pluralDisplayName: "returnRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnRecord,
    metadata: {
      apiName: "repairItem",
      displayName: "repairItem",
      pluralDisplayName: "repairItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedShop = defineLink({
  apiName: "governedShop",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "governedItems",
      displayName: "governedItems",
      pluralDisplayName: "governedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShopGovernor,
    metadata: {
      apiName: "governingShop",
      displayName: "governingShop",
      pluralDisplayName: "governingShop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRepairItem = defineCreateObjectAction({
  objectType: objRepairItem,
  apiName: "register-repair-item",
  displayName: "Register Repair Item",
  description: "Creates a new RepairItem record when an item is physically received at the shop, capturing material, brand, and condition data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemId: reqStr(),
    itemType: reqStr(),
    material: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "initiate-regulatory-assessment",
  displayName: "Initiate Regulatory Assessment",
  description: "Creates a RegulatoryAssessment record for a repair item, triggering jurisdiction-specific consumer-product-safety and brand-authenticity evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    jurisdiction: reqStr(),
    safetyRating: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRepairPhase = defineCreateObjectAction({
  objectType: objRepairPhase,
  apiName: "advance-repair-phase",
  displayName: "Advance Repair Phase",
  description: "Transitions a RepairPhase from in-progress to completed, enforcing the governor's phase-ordering rules and recording completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRepairOperator = defineCreateObjectAction({
  objectType: objRepairOperator,
  apiName: "assign-repair-operator",
  displayName: "Assign Repair Operator",
  description: "Links a qualified RepairOperator to a RepairItem based on certification level and specialization matching.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessItemReturn = defineCreateObjectAction({
  objectType: objReturnRecord,
  apiName: "process-item-return",
  displayName: "Process Item Return",
  description: "Creates a ReturnRecord after post-repair safety and brand-authenticity screening, finalizing the repair lifecycle and recording total cost.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    returnId: reqStr(),
    returnTimestamp: reqTs(),
    postRepairSafetyScreen: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateShopGovernorPolicy = defineCreateObjectAction({
  objectType: objShopGovernor,
  apiName: "update-shop-governor-policy",
  displayName: "Update Shop Governor Policy",
  description: "Updates the governance policy version and enforcement settings on the ShopGovernor, triggering an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorId: reqStr(),
    governorName: reqStr(),
    policyVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
