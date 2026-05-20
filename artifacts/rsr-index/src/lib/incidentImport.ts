import type {
  NormalizedIncident,
  GTDRecord,
  GVARecord,
  ViolenceProjectRecord,
  SourceDataset,
} from '../data/importSchema';
import type { IncidentEntry } from '../data/types';

export function normalizeToIncidentEntry(record: NormalizedIncident): IncidentEntry {
  const typeMap: Record<string, IncidentEntry['type']> = {
    SCHOOL_SHOOTING: 'SCHOOL_SHOOTING',
    MASS_SHOOTING: 'MASS_SHOOTING',
    HATE_ATTACK: 'HATE_ATTACK',
    RELIGIOUS_SITE: 'RELIGIOUS_SITE',
    POLITICAL_VIOLENCE: 'POLITICAL_VIOLENCE',
    VEHICLE_ATTACK: 'VEHICLE_ATTACK',
    BOMBING: 'IDEOLOGICAL_VIOLENCE',
    PREVENTED_PLOT: 'PREVENTED_PLOT',
    IDEOLOGICAL_VIOLENCE: 'IDEOLOGICAL_VIOLENCE',
    INTERNATIONAL_COMPARISON: 'IDEOLOGICAL_VIOLENCE',
  };

  return {
    id: record.id,
    title: record.title,
    date: record.date,
    location: {
      city: record.city,
      state: record.state,
      country: record.country,
      lat: record.latitude,
      lng: record.longitude,
    },
    type: typeMap[record.category] ?? 'MASS_SHOOTING',
    classification: 'VIOLENT',
    motive: record.verifiedMotive ?? `Motive ${record.motiveStatus.toLowerCase()} — under investigation`,
    ideology: record.ideologyTags[0] ?? 'lone-wolf-doctrine',
    casualties: { killed: record.killed, injured: record.injured },
    summary: record.verifiedMotive ?? record.title,
    warningSignsObserved: record.warningSigns,
    institutionalFailures: record.institutionalFailures,
    preventionLessons: record.preventionLessons,
    sourceCount: record.sourceIds.length,
    confidenceScore: record.confidenceScore,
    verificationStatus: record.verificationStatus === 'VERIFIED' ? 'VERIFIED'
      : record.verificationStatus === 'DEVELOPING' ? 'UNDER_REVIEW'
      : 'PARTIALLY_VERIFIED',
    victimCenteredNote: record.victimCenteredNote ?? `${record.killed} killed, ${record.injured} injured. This entry is sourced from ${record.sourceDataset.replace(/_/g, ' ')}.`,
    relatedIds: [...record.ideologyTags, ...record.groupTags],
  };
}

export function normalizeGTDRecord(record: GTDRecord, dataset: SourceDataset = 'START_GTD'): Partial<NormalizedIncident> {
  const month = String(record.imonth).padStart(2, '0');
  const day = String(record.iday).padStart(2, '0');
  return {
    id: `gtd-${record.eventid}`,
    title: record.summary?.slice(0, 80) ?? `${record.city} Attack ${record.iyear}`,
    date: `${record.iyear}-${month}-${day}`,
    year: record.iyear,
    city: record.city,
    country: record.country_txt,
    latitude: record.latitude,
    longitude: record.longitude,
    killed: record.nkill ?? 0,
    injured: record.nwound ?? 0,
    groupTags: record.gname ? [record.gname] : [],
    verifiedMotive: record.motive,
    sourceDataset: dataset,
    verificationStatus: 'PARTIALLY_VERIFIED',
    confidenceScore: 70,
    lastReviewed: new Date().toISOString().split('T')[0],
  };
}

export function normalizeGVARecord(record: GVARecord): Partial<NormalizedIncident> {
  return {
    id: `gva-${record.incident_id}`,
    title: `${record.city_or_county}, ${record.state} — ${record.date}`,
    date: record.date,
    year: parseInt(record.date.split('-')[0] ?? record.date.split('/')[2] ?? '2000'),
    city: record.city_or_county,
    state: record.state,
    country: 'USA',
    latitude: record.latitude,
    longitude: record.longitude,
    killed: record.n_killed,
    injured: record.n_injured,
    sourceDataset: 'GUN_VIOLENCE_ARCHIVE',
    verificationStatus: 'PARTIALLY_VERIFIED',
    confidenceScore: 72,
    lastReviewed: new Date().toISOString().split('T')[0],
  };
}

export function normalizeViolenceProjectRecord(record: ViolenceProjectRecord): Partial<NormalizedIncident> {
  return {
    id: `vp-${record.case_id}`,
    title: record.title,
    date: record.date,
    year: parseInt(record.date.split('-')[0]),
    city: record.location,
    country: 'USA',
    latitude: 0,
    longitude: 0,
    killed: record.fatalities,
    injured: record.injured,
    warningSigns: record.signs_of_crisis ? [record.signs_of_crisis] : [],
    sourceDataset: 'VIOLENCE_PROJECT',
    verificationStatus: 'PARTIALLY_VERIFIED',
    confidenceScore: 78,
    lastReviewed: new Date().toISOString().split('T')[0],
  };
}

export function mergeIncidentImports(
  primaryRecords: IncidentEntry[],
  additionalRecords: IncidentEntry[],
): IncidentEntry[] {
  const existingIds = new Set(primaryRecords.map(r => r.id));
  const newRecords = additionalRecords.filter(r => !existingIds.has(r.id));
  return [...primaryRecords, ...newRecords];
}
