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
    artifactDigest: {
      displayName: 'ArtifactDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isValidated: {
      displayName: 'IsValidated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kotodamaVersion: {
      displayName: 'KotodamaVersion';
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
    validatedAt: {
      displayName: 'ValidatedAt';
      multiplicity: false;
      nullable: false;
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
   * Runs Kotoba S-form validation against the artifact to bind VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
   */
  export interface Params {
    readonly artifactDigest: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValidated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kotodamaVersion: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs Kotoba S-form validation against the artifact to bind VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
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
 * Runs Kotoba S-form validation against the artifact to bind VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactDigest
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValidated]
 * @param {ActionParam.PrimitiveType<"string">} kotodamaVersion
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} validatedAt
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKotodamaArtifact extends ActionDefinition<validateKotodamaArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotodamaArtifact';
    description: 'Runs Kotoba S-form validation against the artifact to bind VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.';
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
