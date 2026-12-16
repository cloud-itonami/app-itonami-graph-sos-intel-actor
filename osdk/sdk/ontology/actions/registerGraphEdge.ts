import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGraphEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeTableName: {
      displayName: 'EdgeTableName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    edgeWeight: {
      displayName: 'EdgeWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceVertexId: {
      displayName: 'SourceVertexId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetVertexId: {
      displayName: 'TargetVertexId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new edge table entry connecting two vertices into the ontology graph.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeTableName: ActionParam.PrimitiveType<'string'>;

    readonly edgeWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceVertexId: ActionParam.PrimitiveType<'string'>;

    readonly targetVertexId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new edge table entry connecting two vertices into the ontology graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGraphEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGraphEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new edge table entry connecting two vertices into the ontology graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edgeTableName
 * @param {ActionParam.PrimitiveType<"double">} [edgeWeight]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceVertexId
 * @param {ActionParam.PrimitiveType<"string">} targetVertexId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGraphEdge extends ActionDefinition<registerGraphEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGraphEdge';
    description: 'Registers a new edge table entry connecting two vertices into the ontology graph.';
    displayName: 'Register Graph Edge';
    modifiedEntities: {
      GraphEdgeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGraphEdge.ParamsDefinition;
    rid: 'ri.action.register-graph-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-graph-edge';

    signatures: registerGraphEdge.Signatures;
  };
  apiName: 'registerGraphEdge';
  type: 'action';
  unsanitizedApiName: 'register-graph-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGraphEdge: registerGraphEdge = {
  apiName: 'registerGraphEdge',
  type: 'action',
  unsanitizedApiName: 'register-graph-edge',
  osdkMetadata: $osdkMetadata,
};
