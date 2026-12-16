import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEdgeDeliveryNode = defineObject({
  apiName: "EdgeDeliveryNode",
  displayName: "Edge Delivery Node",
  pluralDisplayName: "Edge Delivery Nodes",
  description: "A CDN edge node responsible for serving cached content and executing WASM modules at the network periphery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeHostname: str(),
    regionCode: str(),
    provisionedAt: ts(),
    activeModuleCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpinModule = defineObject({
  apiName: "SpinModule",
  displayName: "Spin WASM Module",
  pluralDisplayName: "Spin WASM Modules",
  description: "A Fermyon Spin WebAssembly module deployed to edge nodes for request handling and edge computation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    wasmDigest: str(),
    spinVersion: str(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaArtifact = defineObject({
  apiName: "KotodamaArtifact",
  displayName: "Kotodama Artifact",
  pluralDisplayName: "Kotodama Artifacts",
  description: "A Kotoba S-form specification artifact used for ontology governance and validation binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    kotodamaVersion: str(),
    validatedAt: ts(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasiHostBinding = defineObject({
  apiName: "WasiHostBinding",
  displayName: "WASI Host Binding",
  pluralDisplayName: "WASI Host Bindings",
  description: "A WASI host capability binding that defines the runtime environment available to a Spin module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bindingCategory: str(),
    bindingName: str(),
    isEnabled: bool(),
    boundAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "A structured plan for migrating edge node configurations and Spin module deployments across infrastructure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    sourceRegion: str(),
    targetRegion: str(),
    estimatedDurationMinutes: int(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHostsModule = defineLink({
  apiName: "nodeHostsModule",
  one: {
    object: objEdgeDeliveryNode,
    metadata: {
      apiName: "hostedModules",
      displayName: "hostedModules",
      pluralDisplayName: "hostedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpinModule,
    metadata: {
      apiName: "hostingNode",
      displayName: "hostingNode",
      pluralDisplayName: "hostingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleBindsWasi = defineLink({
  apiName: "moduleBindsWasi",
  one: {
    object: objSpinModule,
    metadata: {
      apiName: "wasiBindings",
      displayName: "wasiBindings",
      pluralDisplayName: "wasiBindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasiHostBinding,
    metadata: {
      apiName: "boundModule",
      displayName: "boundModule",
      pluralDisplayName: "boundModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactValidatesModule = defineLink({
  apiName: "artifactValidatesModule",
  one: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "validatedModules",
      displayName: "validatedModules",
      pluralDisplayName: "validatedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpinModule,
    metadata: {
      apiName: "validatingArtifact",
      displayName: "validatingArtifact",
      pluralDisplayName: "validatingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanTargetsNode = defineLink({
  apiName: "planTargetsNode",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "targetNodes",
      displayName: "targetNodes",
      pluralDisplayName: "targetNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeDeliveryNode,
    metadata: {
      apiName: "targetingPlan",
      displayName: "targetingPlan",
      pluralDisplayName: "targetingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactGovernsPlan = defineLink({
  apiName: "artifactGovernsPlan",
  one: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "governedPlans",
      displayName: "governedPlans",
      pluralDisplayName: "governedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationPlan,
    metadata: {
      apiName: "governingArtifact",
      displayName: "governingArtifact",
      pluralDisplayName: "governingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiCdnEdgeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCdnEdgeGovernedRecords",
      displayName: "itonamiCdnEdgeGovernedRecords",
      pluralDisplayName: "itonamiCdnEdgeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeDeliveryNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiCdnEdgeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCdnEdgeDomainItems",
      displayName: "itonamiCdnEdgeDomainItems",
      pluralDisplayName: "itonamiCdnEdgeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeDeliveryNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProvisionEdgeNode = defineCreateObjectAction({
  objectType: objEdgeDeliveryNode,
  apiName: "provision-edge-node",
  displayName: "Provision Edge Node",
  description: "Provisions a new CDN edge delivery node in the specified region with egress posture configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeHostname: reqStr(),
    regionCode: reqStr(),
    provisionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeploySpinModule = defineCreateObjectAction({
  objectType: objSpinModule,
  apiName: "deploy-spin-module",
  displayName: "Deploy Spin Module",
  description: "Deploys a compiled WASM Spin module to the target edge delivery node with execution mode binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    wasmDigest: reqStr(),
    spinVersion: reqStr(),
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
  description: "Runs Kotoba S-form validation against the artifact to bind VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    kotodamaVersion: reqStr(),
    validatedAt: reqTs(),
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
  description: "Deactivates an edge delivery node, draining active Spin modules and revoking egress permissions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeHostname: reqStr(),
    regionCode: reqStr(),
    provisionedAt: reqTs(),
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
  description: "Executes the migration plan to transfer edge node configurations and modules between regions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    sourceRegion: reqStr(),
    targetRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
