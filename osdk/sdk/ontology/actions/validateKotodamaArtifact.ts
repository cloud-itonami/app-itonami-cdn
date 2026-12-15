import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateKotodamaArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactPath: {
      displayName: 'ArtifactPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastValidatedAt: {
      displayName: 'LastValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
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
   * Run schema validation against the Kotodama S-form specification and update validity status.
   */
  export interface Params {
    readonly artifactPath: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid: ActionParam.PrimitiveType<'boolean'>;

    readonly lastValidatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run schema validation against the Kotodama S-form specification and update validity status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateKotodamaArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateKotodamaArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run schema validation against the Kotodama S-form specification and update validity status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactPath
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isValid
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastValidatedAt]
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKotodamaArtifact extends ActionDefinition<validateKotodamaArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotodamaArtifact';
    description: 'Run schema validation against the Kotodama S-form specification and update validity status.';
    displayName: 'Validate Kotodama Artifact';
    modifiedEntities: {
      KotodamaArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: validateKotodamaArtifact.ParamsDefinition;
    rid: 'ri.action.validate-kotodama-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-kotodama-artifact';

    signatures: validateKotodamaArtifact.Signatures;
  };
  apiName: 'validateKotodamaArtifact';
  type: 'action';
  unsanitizedApiName: 'validate-kotodama-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateKotodamaArtifact: validateKotodamaArtifact = {
  apiName: 'validateKotodamaArtifact',
  type: 'action',
  unsanitizedApiName: 'validate-kotodama-artifact',
  osdkMetadata: $osdkMetadata,
};
