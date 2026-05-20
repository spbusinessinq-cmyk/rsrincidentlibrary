export type SourceType =
  | 'FBI'
  | 'DOJ'
  | 'DHS'
  | 'Court Record'
  | 'Local Reporting'
  | 'Academic Research'
  | 'Watchdog Database'
  | 'START GTD'
  | 'Gun Violence Archive'
  | 'The Violence Project'
  | 'ADL'
  | 'SPLC'
  | 'Public Statement'
  | 'Archive'
  | 'Investigative Journalism';

export type ReliabilityTier = 'TIER_1' | 'TIER_2' | 'TIER_3';

export interface SourceRecord {
  id: string;
  title: string;
  publisher: string;
  sourceType: SourceType;
  url: string;
  datePublished: string;
  dateAccessed: string;
  reliability: ReliabilityTier;
  notes: string;
  usedFor: string[];
}

export const sourceRegistry: SourceRecord[] = [
  {
    id: 'src-gpahe-symbols',
    title: 'Global Extremist Symbols Database',
    publisher: 'Global Project Against Hate and Extremism (GPAHE)',
    sourceType: 'Watchdog Database',
    url: 'https://globalextremism.org/global-extremist-symbols-database/',
    datePublished: '2022-01-01',
    dateAccessed: '2025-05-01',
    reliability: 'TIER_2',
    notes: 'Used for symbol identification, context verification, and cross-referencing extremist symbol classifications. Images from GPAHE are not reproduced unless explicit licensing or permission is confirmed. RSR INDEX uses its own original educational SVG diagrams for all symbol visual references.',
    usedFor: ['symbols'],
  },
  {
    id: 'src-fbi-as-2023',
    title: 'FBI Active Shooter Incidents in the United States — 2023',
    publisher: 'Federal Bureau of Investigation',
    sourceType: 'FBI',
    url: 'https://www.fbi.gov/file-repository/active-shooter-incidents-2023.pdf',
    datePublished: '2024-04-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'Official annual FBI report on active shooter incidents. Methodology covers incidents where a "firearm is actively being discharged to cause harm." Does not include all mass shootings.',
    usedFor: ['incidents', 'methodology'],
  },
  {
    id: 'src-doj-domestic-2024',
    title: 'DOJ Domestic Terrorism Resources and Reports',
    publisher: 'Department of Justice',
    sourceType: 'DOJ',
    url: 'https://www.justice.gov/domestic-terrorism',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'DOJ resource hub for domestic terrorism case data, prosecution records, and policy guidance.',
    usedFor: ['incidents', 'groups', 'ideologies'],
  },
  {
    id: 'src-dhs-terrorism-2023',
    title: 'DHS Threat Assessment: Domestic Violent Extremism',
    publisher: 'Department of Homeland Security',
    sourceType: 'DHS',
    url: 'https://www.dhs.gov/topics/terrorism',
    datePublished: '2023-09-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'Annual DHS threat landscape assessment. Covers domestic violent extremism, foreign terrorist organizations, and hybrid threats.',
    usedFor: ['incidents', 'ideologies', 'groups'],
  },
  {
    id: 'src-start-gtd',
    title: 'Global Terrorism Database (GTD)',
    publisher: 'START Center, University of Maryland',
    sourceType: 'START GTD',
    url: 'https://www.start.umd.edu/gtd/',
    datePublished: '2023-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'Comprehensive open-source database covering domestic and international terrorism incidents since 1970. Primary cross-reference for incident classification. Methodological limitations: data collection shifted post-2012; some incidents may be undercounted.',
    usedFor: ['incidents', 'timeline'],
  },
  {
    id: 'src-gva',
    title: 'Gun Violence Archive',
    publisher: 'Gun Violence Archive',
    sourceType: 'Gun Violence Archive',
    url: 'https://www.gunviolencearchive.org/',
    datePublished: '2024-12-31',
    dateAccessed: '2025-01-20',
    reliability: 'TIER_2',
    notes: 'Crowd-sourced database of gun violence incidents. Broader definition of mass shooting than FBI. Cross-referenced against media and law enforcement reports. Does not adjudicate motive.',
    usedFor: ['incidents'],
  },
  {
    id: 'src-tvp',
    title: 'The Violence Project Mass Shooter Database',
    publisher: 'The Violence Project',
    sourceType: 'The Violence Project',
    url: 'https://www.theviolenceproject.org/',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'Academic database focusing on mass public shootings. Includes biographical and radicalization pathway data. Strong methodological documentation.',
    usedFor: ['incidents', 'methodology'],
  },
  {
    id: 'src-adl-hate',
    title: 'ADL Hate Symbols Database',
    publisher: 'Anti-Defamation League',
    sourceType: 'ADL',
    url: 'https://www.adl.org/resources/hate-symbols/',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_2',
    notes: 'Reference database for hate symbols, dogwhistles, and coded language. Comprehensive but advocates for specific policy positions; cross-reference with academic sources for definitional disputes.',
    usedFor: ['symbols', 'ideologies'],
  },
  {
    id: 'src-splc-files',
    title: 'SPLC Extremist Files',
    publisher: 'Southern Poverty Law Center',
    sourceType: 'SPLC',
    url: 'https://www.splcenter.org/fighting-hate/extremist-files',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_2',
    notes: 'Comprehensive tracking database for hate groups and extremist organizations in the US. Advocacy organization; designations carry policy advocacy context. Used for group identification, cross-referenced with government records where possible.',
    usedFor: ['groups', 'ideologies'],
  },
  {
    id: 'src-court-records-general',
    title: 'Federal Court Records (PACER)',
    publisher: 'US Courts',
    sourceType: 'Court Record',
    url: 'https://pacer.uscourts.gov/',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'Public Access to Court Electronic Records. Primary source for charging documents, plea agreements, sentencing records in federal prosecutions. Highest evidentiary weight.',
    usedFor: ['incidents', 'groups', 'case-files'],
  },
  {
    id: 'src-radicalization-research',
    title: 'Journal of Terrorism and Political Violence',
    publisher: 'Taylor & Francis',
    sourceType: 'Academic Research',
    url: 'https://www.tandfonline.com/journals/ftpv20',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'Peer-reviewed academic journal on terrorism studies. Used for ideological analysis, radicalization pathway research, and methodological frameworks.',
    usedFor: ['ideologies', 'methodology'],
  },
  {
    id: 'src-crt-research',
    title: 'CREST: Centre for Research and Evidence on Security Threats',
    publisher: 'CREST',
    sourceType: 'Academic Research',
    url: 'https://crestresearch.ac.uk/',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'UK government-funded academic research center on security threats. Strong methodological rigor. International scope relevant for ecosystem mapping.',
    usedFor: ['ideologies', 'internet-culture', 'methodology'],
  },
  {
    id: 'src-gwu-extremism',
    title: 'Program on Extremism — George Washington University',
    publisher: 'George Washington University',
    sourceType: 'Academic Research',
    url: 'https://extremism.gwu.edu/',
    datePublished: '2024-01-01',
    dateAccessed: '2025-01-15',
    reliability: 'TIER_1',
    notes: 'Non-partisan research center at GWU. Publishes prosecutorial data on domestic terrorism, biographical profiles, and policy analysis.',
    usedFor: ['groups', 'ideologies', 'incidents'],
  },
];

export function getSourceById(id: string): SourceRecord | undefined {
  return sourceRegistry.find(s => s.id === id);
}

export function getSourcesByType(type: SourceType): SourceRecord[] {
  return sourceRegistry.filter(s => s.sourceType === type);
}

export function getSourcesByTier(tier: ReliabilityTier): SourceRecord[] {
  return sourceRegistry.filter(s => s.reliability === tier);
}

export const RELIABILITY_LABELS: Record<ReliabilityTier, string> = {
  TIER_1: 'Government, academic peer-reviewed, or court records',
  TIER_2: 'Established watchdog organizations or systematic journalism',
  TIER_3: 'Local reporting, single-source, or unconfirmed',
};
