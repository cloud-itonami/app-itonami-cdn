<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cdn — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cdn-v1`
- **Display Name**: Itonami CDN Edge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiCdnEdgeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiCdnEdgeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `EdgeDeliveryNode` (PK: `entityId`) — A CDN edge node responsible for serving cached content and executing WASM modules at the network periphery.
- `SpinModule` (PK: `entityId`) — A Fermyon Spin WebAssembly module deployed to edge nodes for request handling and edge computation.
- `KotodamaArtifact` (PK: `entityId`) — A Kotoba S-form specification artifact used for ontology governance and validation binding.
- `WasiHostBinding` (PK: `entityId`) — A WASI host capability binding that defines the runtime environment available to a Spin module.
- `MigrationPlan` (PK: `entityId`) — A structured plan for migrating edge node configurations and Spin module deployments across infrastructure.
