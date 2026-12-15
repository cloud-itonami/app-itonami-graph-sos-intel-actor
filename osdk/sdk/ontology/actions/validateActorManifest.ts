import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateActorManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityCount: {
      displayName: 'CapabilityCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    hasHeavyDdl: {
      displayName: 'HasHeavyDdl';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastValidatedAt: {
      displayName: 'LastValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestDid: {
      displayName: 'ManifestDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pipelineCount: {
      displayName: 'PipelineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Runs invariant checks over the actor manifest including canonical identity, MCP primitives, and no-heavy-DDL rules.
   */
  export interface Params {
    readonly capabilityCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasHeavyDdl?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastValidatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestDid: ActionParam.PrimitiveType<'string'>;

    readonly pipelineCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs invariant checks over the actor manifest including canonical identity, MCP primitives, and no-heavy-DDL rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateActorManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateActorManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs invariant checks over the actor manifest including canonical identity, MCP primitives, and no-heavy-DDL rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capabilityCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasHeavyDdl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastValidatedAt]
 * @param {ActionParam.PrimitiveType<"string">} manifestDid
 * @param {ActionParam.PrimitiveType<"integer">} pipelineCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateActorManifest extends ActionDefinition<validateActorManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateActorManifest';
    description: 'Runs invariant checks over the actor manifest including canonical identity, MCP primitives, and no-heavy-DDL rules.';
    displayName: 'Validate Actor Manifest';
    modifiedEntities: {
      ActorManifestArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: validateActorManifest.ParamsDefinition;
    rid: 'ri.action.validate-actor-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-actor-manifest';

    signatures: validateActorManifest.Signatures;
  };
  apiName: 'validateActorManifest';
  type: 'action';
  unsanitizedApiName: 'validate-actor-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateActorManifest: validateActorManifest = {
  apiName: 'validateActorManifest',
  type: 'action',
  unsanitizedApiName: 'validate-actor-manifest',
  osdkMetadata: $osdkMetadata,
};
