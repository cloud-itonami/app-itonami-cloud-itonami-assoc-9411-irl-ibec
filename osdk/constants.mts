export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-irl-ibec" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ibecindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411IrlIb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ibec Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Ibec (Irish Business and Employers Confederation) industry self-regulatory rules, membership facts, and compliance provenance under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ibec-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IbecRuleRecord": "ruleId",
  "IbecMemberOrganization": "memberOrgId",
  "ComplianceProvenanceEntry": "provenanceId",
  "IbecPolicyCommittee": "committeeId",
  "IbecSectorClassification": "sectorId",
  "FederationAuditTick": "tickId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IbecRuleRecord",
    "primaryKey": "ruleId"
  },
  "verify-provenance-entry": {
    "objectType": "ComplianceProvenanceEntry",
    "primaryKey": "provenanceId"
  },
  "enroll-member-organization": {
    "objectType": "IbecMemberOrganization",
    "primaryKey": "memberOrgId"
  },
  "convene-policy-committee": {
    "objectType": "IbecPolicyCommittee",
    "primaryKey": "committeeId"
  },
  "record-federation-tick": {
    "objectType": "FederationAuditTick",
    "primaryKey": "tickId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
