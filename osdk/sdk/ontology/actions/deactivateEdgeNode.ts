import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateEdgeNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityGbps: {
      displayName: 'CapacityGbps';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    nodeRegion: {
      displayName: 'NodeRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionedAt: {
      displayName: 'ProvisionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Take an edge delivery node out of active service for maintenance or decommissioning.
   */
  export interface Params {
    readonly capacityGbps: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly nodeRegion: ActionParam.PrimitiveType<'string'>;

    readonly provisionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Take an edge delivery node out of active service for maintenance or decommissioning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateEdgeNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateEdgeNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Take an edge delivery node out of active service for maintenance or decommissioning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capacityGbps
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} nodeRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [provisionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateEdgeNode extends ActionDefinition<deactivateEdgeNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateEdgeNode';
    description: 'Take an edge delivery node out of active service for maintenance or decommissioning.';
    displayName: 'Deactivate Edge Node';
    modifiedEntities: {
      EdgeDeliveryNode: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateEdgeNode.ParamsDefinition;
    rid: 'ri.action.deactivate-edge-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-edge-node';

    signatures: deactivateEdgeNode.Signatures;
  };
  apiName: 'deactivateEdgeNode';
  type: 'action';
  unsanitizedApiName: 'deactivate-edge-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateEdgeNode: deactivateEdgeNode = {
  apiName: 'deactivateEdgeNode',
  type: 'action',
  unsanitizedApiName: 'deactivate-edge-node',
  osdkMetadata: $osdkMetadata,
};
