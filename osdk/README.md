<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-graph-sos-intel-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-graph-sos-intel-actor-v1`
- **Display Name**: Graph System-of-Systems Intelligence Actor
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `graphSosIntelActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `graphSosIntelActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifestArtifact` (PK: `entityId`) — Declarative actor manifest defining capabilities, cron/xrpc pipelines, and governance rules for the graph-sos-intel actor.
- `GraphVertexRecord` (PK: `entityId`) — A vertex table entry in the RisingWave graph substrate representing a node in the system-of-systems graph.
- `GraphEdgeRecord` (PK: `entityId`) — An edge table entry in the RisingWave graph substrate representing a directed relationship between two vertices.
- `IntelSnapshot` (PK: `entityId`) — A compact point-in-time snapshot of graph substrate state produced by the actor's reasoning pipelines.
- `GovernanceGateCheck` (PK: `entityId`) — Result of evaluating one of the 7 required governance gates defined in the actor's cell-plan.
- `MaterializedRelation` (PK: `entityId`) — An mv_* or idx_* relation in the RisingWave substrate tracked as a materialized read-model or index.
