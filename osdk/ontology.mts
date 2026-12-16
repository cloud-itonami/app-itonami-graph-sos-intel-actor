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

export const objActorManifestArtifact = defineObject({
  apiName: "ActorManifestArtifact",
  displayName: "Actor Manifest Artifact",
  pluralDisplayName: "Actor Manifest Artifacts",
  description: "Declarative actor manifest defining capabilities, cron/xrpc pipelines, and governance rules for the graph-sos-intel actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    manifestVersion: str(),
    governanceRuleCount: int(),
    hasHeavyDdl: bool(),
    lastValidatedAt: ts(),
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

export const objGraphVertexRecord = defineObject({
  apiName: "GraphVertexRecord",
  displayName: "Graph Vertex Record",
  pluralDisplayName: "Graph Vertex Records",
  description: "A vertex table entry in the RisingWave graph substrate representing a node in the system-of-systems graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vertexTableName: str(),
    vertexCategory: str(),
    edgeCount: int(),
    lastInventoriedAt: ts(),
    isOrphaned: bool(),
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

export const objGraphEdgeRecord = defineObject({
  apiName: "GraphEdgeRecord",
  displayName: "Graph Edge Record",
  pluralDisplayName: "Graph Edge Records",
  description: "An edge table entry in the RisingWave graph substrate representing a directed relationship between two vertices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeTableName: str(),
    sourceVertexId: str(),
    targetVertexId: str(),
    edgeWeight: dbl(),
    registeredAt: ts(),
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

export const objIntelSnapshot = defineObject({
  apiName: "IntelSnapshot",
  displayName: "Intelligence Snapshot",
  pluralDisplayName: "Intelligence Snapshots",
  description: "A compact point-in-time snapshot of graph substrate state produced by the actor's reasoning pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDigest: str(),
    vertexCount: int(),
    edgeCount: int(),
    materializedRelationCount: int(),
    capturedAt: ts(),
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

export const objGovernanceGateCheck = defineObject({
  apiName: "GovernanceGateCheck",
  displayName: "Governance Gate Check",
  pluralDisplayName: "Governance Gate Checks",
  description: "Result of evaluating one of the 7 required governance gates defined in the actor's cell-plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    gateResult: str(),
    evaluationTimestamp: ts(),
    isBlocking: bool(),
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

export const objMaterializedRelation = defineObject({
  apiName: "MaterializedRelation",
  displayName: "Materialized Relation",
  pluralDisplayName: "Materialized Relations",
  description: "An mv_* or idx_* relation in the RisingWave substrate tracked as a materialized read-model or index.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relationName: str(),
    relationType: str(),
    refreshLagSeconds: dbl(),
    isStale: bool(),
    lastRefreshedAt: ts(),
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

export const linkVertexHasEdge = defineLink({
  apiName: "vertexHasEdge",
  one: {
    object: objGraphVertexRecord,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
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

export const linkEdgeConnectsVertexPair = defineLink({
  apiName: "edgeConnectsVertexPair",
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
      apiName: "incomingEdges",
      displayName: "incomingEdges",
      pluralDisplayName: "incomingEdges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestGovernsGate = defineLink({
  apiName: "manifestGovernsGate",
  one: {
    object: objActorManifestArtifact,
    metadata: {
      apiName: "gateChecks",
      displayName: "gateChecks",
      pluralDisplayName: "gateChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceGateCheck,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCoversRelation = defineLink({
  apiName: "snapshotCoversRelation",
  one: {
    object: objIntelSnapshot,
    metadata: {
      apiName: "coveredRelations",
      displayName: "coveredRelations",
      pluralDisplayName: "coveredRelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterializedRelation,
    metadata: {
      apiName: "capturingSnapshot",
      displayName: "capturingSnapshot",
      pluralDisplayName: "capturingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestAuthorizesSnapshot = defineLink({
  apiName: "manifestAuthorizesSnapshot",
  one: {
    object: objActorManifestArtifact,
    metadata: {
      apiName: "authorizedSnapshots",
      displayName: "authorizedSnapshots",
      pluralDisplayName: "authorizedSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelSnapshot,
    metadata: {
      apiName: "authorizingManifest",
      displayName: "authorizingManifest",
      pluralDisplayName: "authorizingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "graphSosIntelActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "graphSosIntelActorGovernedRecords",
      displayName: "graphSosIntelActorGovernedRecords",
      pluralDisplayName: "graphSosIntelActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifestArtifact,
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
  apiName: "graphSosIntelActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "graphSosIntelActorDomainItems",
      displayName: "graphSosIntelActorDomainItems",
      pluralDisplayName: "graphSosIntelActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifestArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterGraphVertex = defineCreateObjectAction({
  objectType: objGraphVertexRecord,
  apiName: "register-graph-vertex",
  displayName: "Register Graph Vertex",
  description: "Registers a new vertex table entry from the RisingWave substrate into the ontology graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vertexTableName: reqStr(),
    vertexCategory: reqStr(),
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
  description: "Registers a new edge table entry connecting two vertices into the ontology graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edgeTableName: reqStr(),
    sourceVertexId: reqStr(),
    targetVertexId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureGraphSnapshot = defineCreateObjectAction({
  objectType: objIntelSnapshot,
  apiName: "capture-graph-snapshot",
  displayName: "Capture Graph Snapshot",
  description: "Produces a compact point-in-time snapshot of the current graph substrate state including vertex, edge, and relation counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDigest: reqStr(),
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
  description: "Runs one of the 7 required governance gates and records the pass/fail/blocked result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    gateResult: reqStr(),
    evaluationTimestamp: reqTs(),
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
  description: "Runs invariant checks over the actor manifest including canonical identity, MCP primitives only, and no heavy DDL.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    manifestVersion: reqStr(),
    governanceRuleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
