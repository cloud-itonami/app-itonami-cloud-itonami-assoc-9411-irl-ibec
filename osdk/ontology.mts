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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-irl-ibec under ADR-2608130100 and ADR-0093.",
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

export const objIbecRuleRecord = defineObject({
  apiName: "IbecRuleRecord",
  displayName: "Industry Rule Record",
  pluralDisplayName: "Industry Rule Records",
  description: "A single self-regulatory rule or code of practice published by Ibec, with provenance and verification status.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isCurrentlyActive: bool(),
    memberOrgId: str(),
    committeeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIbecMemberOrganization = defineObject({
  apiName: "IbecMemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "An employer or business organization that holds membership in Ibec.",
  primaryKeyPropertyApiName: "memberOrgId",
  titlePropertyApiName: "memberOrgId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberOrgId: str(),
    orgName: str(),
    sectorCode: str(),
    membershipTier: str(),
    joinedDate: ts(),
    isActiveMember: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceProvenanceEntry = defineObject({
  apiName: "ComplianceProvenanceEntry",
  displayName: "Provenance Entry",
  pluralDisplayName: "Provenance Entrys",
  description: "An audit-ledger entry recording the verification status and source URL for a fact or rule.",
  primaryKeyPropertyApiName: "provenanceId",
  titlePropertyApiName: "provenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provenanceId: str(),
    sourceUrl: str(),
    verificationLevel: str(),
    verifiedDate: ts(),
    tickNumber: int(),
    isVerified: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIbecPolicyCommittee = defineObject({
  apiName: "IbecPolicyCommittee",
  displayName: "Policy Committee",
  pluralDisplayName: "Policy Committees",
  description: "A committee within Ibec responsible for developing or overseeing a set of industry rules.",
  primaryKeyPropertyApiName: "committeeId",
  titlePropertyApiName: "committeeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    committeeId: str(),
    committeeName: str(),
    focusArea: str(),
    memberCount: int(),
    convenedDate: ts(),
    isConvening: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIbecSectorClassification = defineObject({
  apiName: "IbecSectorClassification",
  displayName: "Sector Classification",
  pluralDisplayName: "Sector Classifications",
  description: "An ISIC-based sector classification used to categorize member organizations and rules.",
  primaryKeyPropertyApiName: "sectorId",
  titlePropertyApiName: "sectorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sectorId: str(),
    isicCode: str(),
    sectorLabel: str(),
    parentSectorId: str(),
    classificationDepth: int(),
    isCurrentVersion: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFederationAuditTick = defineObject({
  apiName: "FederationAuditTick",
  displayName: "Federation Audit Tick",
  pluralDisplayName: "Federation Audit Ticks",
  description: "An audit tick entry in the cloud-itonami compliance-fact federation ledger tracking cross-repo consistency.",
  primaryKeyPropertyApiName: "tickId",
  titlePropertyApiName: "tickId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tickId: str(),
    tickNumber: int(),
    repoSlug: str(),
    tickTimestamp: ts(),
    parityScore: dbl(),
    isGapResolved: bool(),
    sectorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleBelongsToSector = defineLink({
  apiName: "ruleBelongsToSector",
  one: {
    object: objIbecRuleRecord,
    metadata: {
      apiName: "sectorClassification",
      displayName: "sectorClassification",
      pluralDisplayName: "sectorClassification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIbecSectorClassification,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkMemberOrgHoldsMembership = defineLink({
  apiName: "memberOrgHoldsMembership",
  one: {
    object: objIbecMemberOrganization,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIbecRuleRecord,
    metadata: {
      apiName: "memberOrganizations",
      displayName: "memberOrganizations",
      pluralDisplayName: "memberOrganizations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberOrgId",
});

export const linkRuleHasProvenance = defineLink({
  apiName: "ruleHasProvenance",
  one: {
    object: objIbecRuleRecord,
    metadata: {
      apiName: "provenanceEntry",
      displayName: "provenanceEntry",
      pluralDisplayName: "provenanceEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceProvenanceEntry,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkCommitteeOverseesRules = defineLink({
  apiName: "committeeOverseesRules",
  one: {
    object: objIbecPolicyCommittee,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIbecRuleRecord,
    metadata: {
      apiName: "committees",
      displayName: "committees",
      pluralDisplayName: "committees",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "committeeId",
});

export const linkSectorClassifiedByTick = defineLink({
  apiName: "sectorClassifiedByTick",
  one: {
    object: objIbecSectorClassification,
    metadata: {
      apiName: "auditTick",
      displayName: "auditTick",
      pluralDisplayName: "auditTick",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFederationAuditTick,
    metadata: {
      apiName: "sectorClassifications",
      displayName: "sectorClassifications",
      pluralDisplayName: "sectorClassifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sectorId",
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIbecRuleRecord,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Create a new industry rule record in the Ibec catalog with initial provenance.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProvenanceEntry = defineCreateObjectAction({
  objectType: objComplianceProvenanceEntry,
  apiName: "verify-provenance-entry",
  displayName: "Verify Provenance Entry",
  description: "Mark a provenance entry as fully verified and update the verification level.",
  status: "active",
  parameterConfiguration: {
    provenanceId: reqStr(),
    sourceUrl: reqStr(),
    verificationLevel: reqStr(),
    verifiedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollMemberOrganization = defineCreateObjectAction({
  objectType: objIbecMemberOrganization,
  apiName: "enroll-member-organization",
  displayName: "Enroll Member Organization",
  description: "Register a new member organization and assign it to a membership tier.",
  status: "active",
  parameterConfiguration: {
    memberOrgId: reqStr(),
    orgName: reqStr(),
    sectorCode: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConvenePolicyCommittee = defineCreateObjectAction({
  objectType: objIbecPolicyCommittee,
  apiName: "convene-policy-committee",
  displayName: "Convene Policy Committee",
  description: "Create and activate a new policy committee with a defined focus area.",
  status: "active",
  parameterConfiguration: {
    committeeId: reqStr(),
    committeeName: reqStr(),
    focusArea: reqStr(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFederationTick = defineCreateObjectAction({
  objectType: objFederationAuditTick,
  apiName: "record-federation-tick",
  displayName: "Record Federation Audit Tick",
  description: "Log a new audit tick in the compliance-fact federation ledger with parity scoring.",
  status: "active",
  parameterConfiguration: {
    tickId: reqStr(),
    tickNumber: reqInt(),
    repoSlug: reqStr(),
    tickTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
