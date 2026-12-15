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
  description: "Common governed interface for cloud-itonami/app-itonami-graph-sos-intel-actor under ADR-2608130100 and ADR-0093.",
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

export const objGraphVertexRecord = defineObject({
  apiName: "GraphVertexRecord",
  displayName: "Graph Vertex Record",
  pluralDisplayName: "Graph Vertex Records",
  description: "A single vertex node in the RisingWave graph substrate, representing an entity or relationship endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vertexLabel: str(),
    vertexKey: str(),
    edgeCount: int(),
    lastSeenAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphEdgeRecord = defineObject({
  apiName: "GraphEdgeRecord",
  displayName: "Graph Edge Record",
  pluralDisplayName: "Graph Edge Records",
  description: "A directed or undirected edge connecting two vertices in the RisingWave graph substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeLabel: str(),
    sourceVertexKey: str(),
    targetVertexKey: str(),
    weight: dbl(),
    lastSeenAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterializedRelation = defineObject({
  apiName: "MaterializedRelation",
  displayName: "Materialized Relation",
  pluralDisplayName: "Materialized Relations",
  description: "A RisingWave materialized view or read-model relation used for pre-computed graph analytics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relationName: str(),
    relationKind: str(),
    refreshLagMs: int(),
    isHealthy: bool(),
    lastRefreshAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelSnapshot = defineObject({
  apiName: "IntelSnapshot",
  displayName: "Intelligence Snapshot",
  pluralDisplayName: "Intelligence Snapshots",
  description: "A compact point-in-time snapshot of graph state produced by the actor for downstream reasoning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotId: str(),
    vertexCount: int(),
    edgeCount: int(),
    coverageRatio: dbl(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceGateCheck = defineObject({
  apiName: "GovernanceGateCheck",
  displayName: "Governance Gate Check",
  pluralDisplayName: "Governance Gate Checks",
  description: "Result of evaluating one of the seven required governance gates before allowing actor effects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    gateName: str(),
    passed: bool(),
    severity: str(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifestArtifact = defineObject({
  apiName: "ActorManifestArtifact",
  displayName: "Actor Manifest Artifact",
  pluralDisplayName: "Actor Manifest Artifacts",
  description: "The declarative actor manifest defining capabilities, pipelines, and governance rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDid: str(),
    capabilityCount: int(),
    pipelineCount: int(),
    hasHeavyDdl: bool(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVertexHasEdge = defineLink({
  apiName: "vertexHasEdge",
  one: {
    object: objGraphVertexRecord,
    metadata: {
      apiName: "edges",
      displayName: "edges",
      pluralDisplayName: "edges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphEdgeRecord,
    metadata: {
      apiName: "sourceVertex",
      displayName: "sourceVertex",
      pluralDisplayName: "sourceVertex",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeConnectsVertex = defineLink({
  apiName: "edgeConnectsVertex",
  one: {
    object: objGraphEdgeRecord,
    metadata: {
      apiName: "targetVertex",
      displayName: "targetVertex",
      pluralDisplayName: "targetVertex",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphVertexRecord,
    metadata: {
      apiName: "edges",
      displayName: "edges",
      pluralDisplayName: "edges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterializedRelationCoversVertex = defineLink({
  apiName: "materializedRelationCoversVertex",
  one: {
    object: objMaterializedRelation,
    metadata: {
      apiName: "coveredVertices",
      displayName: "coveredVertices",
      pluralDisplayName: "coveredVertices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphVertexRecord,
    metadata: {
      apiName: "coveringRelation",
      displayName: "coveringRelation",
      pluralDisplayName: "coveringRelation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotContainsVertex = defineLink({
  apiName: "snapshotContainsVertex",
  one: {
    object: objIntelSnapshot,
    metadata: {
      apiName: "snapshotVertices",
      displayName: "snapshotVertices",
      pluralDisplayName: "snapshotVertices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphVertexRecord,
    metadata: {
      apiName: "containingSnapshot",
      displayName: "containingSnapshot",
      pluralDisplayName: "containingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestDefinesGate = defineLink({
  apiName: "manifestDefinesGate",
  one: {
    object: objActorManifestArtifact,
    metadata: {
      apiName: "definedGates",
      displayName: "definedGates",
      pluralDisplayName: "definedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceGateCheck,
    metadata: {
      apiName: "definingManifest",
      displayName: "definingManifest",
      pluralDisplayName: "definingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCaptureGraphSnapshot = defineCreateObjectAction({
  objectType: objIntelSnapshot,
  apiName: "capture-graph-snapshot",
  displayName: "Capture Graph Snapshot",
  description: "Creates a new compact snapshot of current graph state by counting vertices and edges from the RisingWave substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotId: reqStr(),
    vertexCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernanceGate = defineCreateObjectAction({
  objectType: objGovernanceGateCheck,
  apiName: "evaluate-governance-gate",
  displayName: "Evaluate Governance Gate",
  description: "Runs a single governance gate check and records the pass/fail result with severity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    gateName: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGraphVertex = defineCreateObjectAction({
  objectType: objGraphVertexRecord,
  apiName: "register-graph-vertex",
  displayName: "Register Graph Vertex",
  description: "Registers or updates a vertex record in the ontology from the RisingWave vertex table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vertexLabel: reqStr(),
    vertexKey: reqStr(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGraphEdge = defineCreateObjectAction({
  objectType: objGraphEdgeRecord,
  apiName: "register-graph-edge",
  displayName: "Register Graph Edge",
  description: "Registers or updates an edge record connecting two vertices in the graph substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edgeLabel: reqStr(),
    sourceVertexKey: reqStr(),
    targetVertexKey: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateActorManifest = defineCreateObjectAction({
  objectType: objActorManifestArtifact,
  apiName: "validate-actor-manifest",
  displayName: "Validate Actor Manifest",
  description: "Runs invariant checks over the actor manifest including canonical identity, MCP primitives, and no-heavy-DDL rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDid: reqStr(),
    capabilityCount: reqInt(),
    pipelineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
