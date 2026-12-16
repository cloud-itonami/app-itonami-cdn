export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cdn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cdn-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicdnedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCdn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami CDN Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for managing WASM-based CDN edge delivery nodes, Spin module deployments, and Kotodama artifact validation across the Itonami cloud infrastructure." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiCdnEdgeToRepositoryAnchor",
    "fromObject": "EdgeDeliveryNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiCdnEdgeToCanonicalParent",
    "fromObject": "EdgeDeliveryNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-cdn-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EdgeDeliveryNode": "entityId",
  "SpinModule": "entityId",
  "KotodamaArtifact": "entityId",
  "WasiHostBinding": "entityId",
  "MigrationPlan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-edge-node": {
    "objectType": "EdgeDeliveryNode",
    "primaryKey": "entityId"
  },
  "deploy-spin-module": {
    "objectType": "SpinModule",
    "primaryKey": "entityId"
  },
  "validate-kotodama-artifact": {
    "objectType": "KotodamaArtifact",
    "primaryKey": "entityId"
  },
  "deactivate-edge-node": {
    "objectType": "EdgeDeliveryNode",
    "primaryKey": "entityId"
  },
  "apply-migration-plan": {
    "objectType": "MigrationPlan",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
