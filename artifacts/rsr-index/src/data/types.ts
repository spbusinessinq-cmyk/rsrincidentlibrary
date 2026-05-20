export type Classification =
  | 'PHILOSOPHICAL'
  | 'CULTURAL_FRINGE'
  | 'WATCH'
  | 'EXTREMIST'
  | 'VIOLENT';

export type VerificationStatus =
  | 'VERIFIED'
  | 'PARTIALLY_VERIFIED'
  | 'DISPUTED'
  | 'ARCHIVAL'
  | 'UNDER_REVIEW';

export interface IdeologyEntry {
  id: string;
  title: string;
  classification: Classification;
  summary: string;
  description: string;
  tags: string[];
  sourceCount: number;
  confidenceScore: number;
  verificationStatus: VerificationStatus;
  relatedIds: string[];
  timelineRefs: string[];
  lastUpdated: string;
}

export interface IncidentEntry {
  id: string;
  title: string;
  date: string;
  location: {
    city: string;
    state?: string;
    country: string;
    lat: number;
    lng: number;
  };
  type:
    | 'SCHOOL_SHOOTING'
    | 'MASS_SHOOTING'
    | 'HATE_ATTACK'
    | 'RELIGIOUS_SITE'
    | 'POLITICAL_VIOLENCE'
    | 'VEHICLE_ATTACK'
    | 'PREVENTED_PLOT'
    | 'IDEOLOGICAL_VIOLENCE';
  classification: Classification;
  motive: string;
  ideology: string;
  casualties: { killed: number; injured: number };
  summary: string;
  warningSignsObserved: string[];
  institutionalFailures: string[];
  preventionLessons: string[];
  sourceCount: number;
  confidenceScore: number;
  verificationStatus: VerificationStatus;
  victimCenteredNote: string;
  relatedIds: string[];
}

export interface GroupEntry {
  id: string;
  title: string;
  classification: Classification;
  category: string;
  summary: string;
  description: string;
  tags: string[];
  foundedEra: string;
  status: 'ACTIVE' | 'DEFUNCT' | 'FRAGMENTED' | 'MONITORED';
  platforms: string[];
  sourceCount: number;
  confidenceScore: number;
  verificationStatus: VerificationStatus;
  relatedIds: string[];
  lastUpdated: string;
}

export interface SymbolImageData {
  status?: 'approved' | 'pending' | 'withheld';
  imageUrl?: string;
  caption?: string;
  credit?: string;
  license?: string;
  sourceUrl?: string;
  sensitivityLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface SymbolEntry {
  id: string;
  title: string;
  classification: Classification;
  category:
    | 'NUMERIC_DOGWHISTLE'
    | 'VISUAL_SYMBOL'
    | 'CODED_SLOGAN'
    | 'MEME_ICONOGRAPHY'
    | 'HISTORICAL_MISUSE';
  summary: string;
  description: string;
  originContext: string;
  extremistMisuse: string;
  commonEnvironments?: string[];
  cautionNote?: string;
  imageData?: SymbolImageData;
  tags: string[];
  sourceCount: number;
  confidenceScore: number;
  verificationStatus: VerificationStatus;
  relatedIds: string[];
}

export interface InternetCultureEntry {
  id: string;
  title: string;
  classification: Classification;
  category: string;
  summary: string;
  description: string;
  platforms: string[];
  radicalizationRisk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  tags: string[];
  sourceCount: number;
  confidenceScore: number;
  relatedIds: string[];
}

export interface CaseFileSection {
  heading: string;
  content: string;
}

export interface CaseFile {
  id: string;
  title: string;
  subtitle: string;
  classification: Classification;
  summary: string;
  sections: CaseFileSection[];
  keyFindings: string[];
  sourceCount: number;
  confidenceScore: number;
  tags: string[];
  relatedIds: string[];
  publishedDate: string;
  lastUpdated: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  year: number;
  title: string;
  description: string;
  category:
    | 'INCIDENT'
    | 'IDEOLOGICAL_MILESTONE'
    | 'PLATFORM_MIGRATION'
    | 'INTERNET_CULTURE'
    | 'INSTITUTIONAL';
  classification: Classification;
  relatedIds: string[];
}

export interface PlatformEntry {
  id: string;
  name: string;
  status: 'ACTIVE' | 'DECLINING' | 'BANNED' | 'MONITORED';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  summary: string;
  migrationPatterns: string[];
  amplificationBehaviors: string[];
  ecosystems: string[];
  userBase: string;
  moderation: 'STRICT' | 'MODERATE' | 'MINIMAL' | 'NONE';
  relatedIds: string[];
}

export type SourceLabel =
  | 'DOJ'
  | 'FBI'
  | 'DHS'
  | 'COURT_RECORDS'
  | 'ACADEMIC'
  | 'LOCAL_REPORTING'
  | 'INVESTIGATIVE'
  | 'PUBLIC_STATEMENT'
  | 'ARCHIVE'
  | 'WATCHDOG';

export interface SourceEntry {
  id: string;
  label: SourceLabel;
  title: string;
  organization: string;
  year: number;
  verificationStatus: VerificationStatus;
  summary: string;
  relatedIds: string[];
  url?: string;
  pdfUrl?: string;
  keyFindings?: string[];
  citation?: string;
  reliability?: string;
  archiveStatus?: 'ACTIVE' | 'ARCHIVED' | 'UNAVAILABLE';
  courtName?: string;
  caseName?: string;
  docketNumber?: string;
  jurisdiction?: string;
  rulingType?: string;
}

export type AnyEntry =
  | (IdeologyEntry & { _type: 'ideology' })
  | (IncidentEntry & { _type: 'incident' })
  | (GroupEntry & { _type: 'group' })
  | (SymbolEntry & { _type: 'symbol' })
  | (InternetCultureEntry & { _type: 'internet-culture' })
  | (CaseFile & { _type: 'case-file' });
