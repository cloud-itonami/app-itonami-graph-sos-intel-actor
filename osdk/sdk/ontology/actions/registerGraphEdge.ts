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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeLabel: {
      displayName: 'EdgeLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceVertexKey: {
      displayName: 'SourceVertexKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetVertexKey: {
      displayName: 'TargetVertexKey';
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
    weight: {
      displayName: 'Weight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Registers or updates an edge record connecting two vertices in the graph substrate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeLabel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceVertexKey: ActionParam.PrimitiveType<'string'>;

    readonly targetVertexKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weight?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates an edge record connecting two vertices in the graph substrate.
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
 * Registers or updates an edge record connecting two vertices in the graph substrate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edgeLabel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceVertexKey
 * @param {ActionParam.PrimitiveType<"string">} targetVertexKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weight]
 */
export interface registerGraphEdge extends ActionDefinition<registerGraphEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGraphEdge';
    description: 'Registers or updates an edge record connecting two vertices in the graph substrate.';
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
