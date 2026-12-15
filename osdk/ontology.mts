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
  description: "Common governed interface for cloud-itonami/app-itonami-cdn under ADR-2608130100 and ADR-0093.",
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

export const objSpinModule = defineObject({
  apiName: "SpinModule",
  displayName: "Spin WASM Module",
  pluralDisplayName: "Spin WASM Modules",
  description: "A Fermyon Spin WebAssembly module deployed to the Itonami CDN edge runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    wasmBinarySizeBytes: int(),
    spinVersion: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasiHostBinding = defineObject({
  apiName: "WasiHostBinding",
  displayName: "WASI Host Binding",
  pluralDisplayName: "WASI Host Bindings",
  description: "A WASI (WebAssembly System Interface) host function binding generated for a Spin module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bindingCategory: str(),
    bindingFunction: str(),
    isStub: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeDeliveryNode = defineObject({
  apiName: "EdgeDeliveryNode",
  displayName: "Edge Delivery Node",
  pluralDisplayName: "Edge Delivery Nodes",
  description: "A CDN edge node responsible for serving WASM modules to end users.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeRegion: str(),
    capacityGbps: dbl(),
    isActive: bool(),
    provisionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaArtifact = defineObject({
  apiName: "KotodamaArtifact",
  displayName: "Kotodama Artifact",
  pluralDisplayName: "Kotodama Artifacts",
  description: "A Kotodama S-form governed artifact (JSON-LD) used for ontology and metadata management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    schemaVersion: str(),
    isValid: bool(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "An EDN-based migration plan for evolving the CDN ontology and data schema.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    waveNumber: int(),
    isApplied: bool(),
    appliedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkModuleHasWasiBinding = defineLink({
  apiName: "moduleHasWasiBinding",
  one: {
    object: objSpinModule,
    metadata: {
      apiName: "hostBindings",
      displayName: "hostBindings",
      pluralDisplayName: "hostBindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasiHostBinding,
    metadata: {
      apiName: "parentModule",
      displayName: "parentModule",
      pluralDisplayName: "parentModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeServesModule = defineLink({
  apiName: "nodeServesModule",
  one: {
    object: objEdgeDeliveryNode,
    metadata: {
      apiName: "servedModules",
      displayName: "servedModules",
      pluralDisplayName: "servedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpinModule,
    metadata: {
      apiName: "servingNode",
      displayName: "servingNode",
      pluralDisplayName: "servingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactGovernedByMigration = defineLink({
  apiName: "artifactGovernedByMigration",
  one: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "governingMigrations",
      displayName: "governingMigrations",
      pluralDisplayName: "governingMigrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationPlan,
    metadata: {
      apiName: "governedArtifact",
      displayName: "governedArtifact",
      pluralDisplayName: "governedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsModule = defineLink({
  apiName: "migrationAffectsModule",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "affectedModules",
      displayName: "affectedModules",
      pluralDisplayName: "affectedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpinModule,
    metadata: {
      apiName: "affectingMigration",
      displayName: "affectingMigration",
      pluralDisplayName: "affectingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDeploySpinModule = defineCreateObjectAction({
  objectType: objSpinModule,
  apiName: "deploy-spin-module",
  displayName: "Deploy Spin Module",
  description: "Deploy a compiled Spin WASM module to the CDN edge runtime and mark it as deployed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    wasmBinarySizeBytes: reqInt(),
    spinVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionEdgeNode = defineCreateObjectAction({
  objectType: objEdgeDeliveryNode,
  apiName: "provision-edge-node",
  displayName: "Provision Edge Node",
  description: "Provision a new CDN edge delivery node in a specified region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeRegion: reqStr(),
    capacityGbps: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotodamaArtifact = defineCreateObjectAction({
  objectType: objKotodamaArtifact,
  apiName: "validate-kotodama-artifact",
  displayName: "Validate Kotodama Artifact",
  description: "Run schema validation against the Kotodama S-form specification and update validity status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    schemaVersion: reqStr(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyMigrationPlan = defineCreateObjectAction({
  objectType: objMigrationPlan,
  apiName: "apply-migration-plan",
  displayName: "Apply Migration Plan",
  description: "Execute an EDN-based migration plan and mark it as applied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    waveNumber: reqInt(),
    isApplied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateEdgeNode = defineCreateObjectAction({
  objectType: objEdgeDeliveryNode,
  apiName: "deactivate-edge-node",
  displayName: "Deactivate Edge Node",
  description: "Take an edge delivery node out of active service for maintenance or decommissioning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeRegion: reqStr(),
    capacityGbps: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
