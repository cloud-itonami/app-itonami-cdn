export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cdn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cdn-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicdnwasm" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCdn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami WASM CDN Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Itonami WASM CDN platform, modeling Spin modules, WASI host bindings, edge delivery nodes, and Kotodama artifact governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-cdn-wasm-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpinModule": "entityId",
  "WasiHostBinding": "entityId",
  "EdgeDeliveryNode": "entityId",
  "KotodamaArtifact": "entityId",
  "MigrationPlan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deploy-spin-module": {
    "objectType": "SpinModule",
    "primaryKey": "entityId"
  },
  "provision-edge-node": {
    "objectType": "EdgeDeliveryNode",
    "primaryKey": "entityId"
  },
  "validate-kotodama-artifact": {
    "objectType": "KotodamaArtifact",
    "primaryKey": "entityId"
  },
  "apply-migration-plan": {
    "objectType": "MigrationPlan",
    "primaryKey": "entityId"
  },
  "deactivate-edge-node": {
    "objectType": "EdgeDeliveryNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
