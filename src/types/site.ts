export type ServiceSlug =
  | 'general-procurement'
  | 'logistics-distribution'
  | 'oil-gas-procurement'
  | 'construction-materials'
  | 'importation-exportation'
  | 'industrial-equipment'
  | 'other-procurement';

export interface ServiceCategory {
  id: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  scopePoints: string[];
  deliverables: string[];
  complianceNote?: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  visualType: 'photo' | 'blueprint';
  blueprintCode?: string;
}

export interface IndustrySector {
  id: string;
  index: string;
  title: string;
  summary: string;
  supportScope: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface PlaceholderRecord {
  id: string;
  field: string;
  currentDisplay: string;
  status: 'pending_confirmation';
  ownerNote: string;
}

export interface RFQFormPayload {
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  serviceCategory: string;
  description: string;
  privacyAcknowledged: boolean;
}

export interface ContactFormPayload {
  fullName: string;
  email: string;
  subjectCategory: string;
  message: string;
  privacyAcknowledged: boolean;
}

export interface SubmissionApiResponse {
  success: boolean;
  referenceCode: string;
  submittedAt: string;
  message: string;
  attachmentStored?: boolean;
}
