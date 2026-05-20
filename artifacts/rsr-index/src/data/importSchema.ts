export type IncidentCategory =
  | 'SCHOOL_SHOOTING'
  | 'MASS_SHOOTING'
  | 'HATE_ATTACK'
  | 'RELIGIOUS_SITE'
  | 'POLITICAL_VIOLENCE'
  | 'VEHICLE_ATTACK'
  | 'BOMBING'
  | 'PREVENTED_PLOT'
  | 'IDEOLOGICAL_VIOLENCE'
  | 'INTERNATIONAL_COMPARISON';

export type ImportVerificationStatus =
  | 'VERIFIED'
  | 'PARTIALLY_VERIFIED'
  | 'DEVELOPING'
  | 'DISPUTED'
  | 'ARCHIVAL';

export type SourceDataset =
  | 'MANUAL_CURATED'
  | 'FBI_ACTIVE_SHOOTER'
  | 'START_GTD'
  | 'GUN_VIOLENCE_ARCHIVE'
  | 'VIOLENCE_PROJECT'
  | 'EVERYTOWN'
  | 'MOTHER_JONES'
  | 'SPLC';

export interface NormalizedIncident {
  id: string;
  title: string;
  date: string;
  year: number;
  city: string;
  state?: string;
  country: string;
  latitude: number;
  longitude: number;
  category: IncidentCategory;
  subcategories: string[];
  targetType: string;
  killed: number;
  injured: number;
  perpetratorStatus: string;
  motiveStatus: 'CONFIRMED' | 'DEVELOPING' | 'DISPUTED' | 'UNKNOWN';
  verifiedMotive?: string;
  ideologyTags: string[];
  groupTags: string[];
  weaponMethodGeneral: string;
  warningSigns: string[];
  institutionalFailures: string[];
  preventionLessons: string[];
  sourceIds: string[];
  sourceDataset: SourceDataset;
  verificationStatus: ImportVerificationStatus;
  confidenceScore: number;
  lastReviewed: string;
  victimCenteredNote?: string;
  relatedCaseFileId?: string;
}

export interface GTDRecord {
  iyear: number;
  imonth: number;
  iday: number;
  country_txt: string;
  region_txt: string;
  city: string;
  latitude: number;
  longitude: number;
  attacktype1_txt: string;
  targtype1_txt: string;
  nkill: number;
  nwound: number;
  gname: string;
  motive: string;
  summary: string;
  eventid: string;
}

export interface GVARecord {
  incident_id: string;
  date: string;
  state: string;
  city_or_county: string;
  address: string;
  n_killed: number;
  n_injured: number;
  incident_url: string;
  source_url: string;
  congressional_district: string;
  gun_stolen: string;
  gun_type: string;
  incident_characteristics: string;
  latitude: number;
  longitude: number;
  location_description: string;
  n_guns_involved: number;
  notes: string;
  participant_age_group: string;
  participant_gender: string;
  participant_name: string;
  participant_relationship: string;
  participant_status: string;
  participant_type: string;
  state_house_district: string;
  state_senate_district: string;
}

export interface ViolenceProjectRecord {
  case_id: string;
  title: string;
  location: string;
  date: string;
  fatalities: number;
  injured: number;
  total_victims: number;
  venue: string;
  trigger: string;
  signs_of_crisis: string;
  prior_le_contact: string;
  weapon_type: string;
  weapon_details: string;
  age_shooter: number;
  race: string;
  gender: string;
  immigration_status: string;
  mental_illness: string;
  substance_use: string;
  relationship_status: string;
}
