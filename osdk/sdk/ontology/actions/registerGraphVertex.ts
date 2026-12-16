import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGraphVertex {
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
    edgeCount: {
      displayName: 'EdgeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isOrphaned: {
      displayName: 'IsOrphaned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInventoriedAt: {
      displayName: 'LastInventoriedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    vertexCategory: {
      displayName: 'VertexCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vertexTableName: {
      displayName: 'VertexTableName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new vertex table entry from the RisingWave substrate into the ontology graph.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOrphaned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInventoriedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vertexCategory: ActionParam.PrimitiveType<'string'>;

    readonly vertexTableName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new vertex table entry from the RisingWave substrate into the ontology graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGraphVertex.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGraphVertex.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new vertex table entry from the RisingWave substrate into the ontology graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} edgeCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOrphaned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInventoriedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vertexCategory
 * @param {ActionParam.PrimitiveType<"string">} vertexTableName
 */
export interface registerGraphVertex extends ActionDefinition<registerGraphVertex.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGraphVertex';
    description: 'Registers a new vertex table entry from the RisingWave substrate into the ontology graph.';
    displayName: 'Register Graph Vertex';
    modifiedEntities: {
      GraphVertexRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGraphVertex.ParamsDefinition;
    rid: 'ri.action.register-graph-vertex';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-graph-vertex';

    signatures: registerGraphVertex.Signatures;
  };
  apiName: 'registerGraphVertex';
  type: 'action';
  unsanitizedApiName: 'register-graph-vertex';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGraphVertex: registerGraphVertex = {
  apiName: 'registerGraphVertex',
  type: 'action',
  unsanitizedApiName: 'register-graph-vertex',
  osdkMetadata: $osdkMetadata,
};
