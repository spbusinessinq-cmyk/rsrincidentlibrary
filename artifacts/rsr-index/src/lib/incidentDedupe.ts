import type { IncidentEntry } from '../data/types';

function normalizeTitle(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
}

function dateDistance(a: string, b: string): number {
  const da = new Date(a).getTime();
  const db = new Date(b).getTime();
  return Math.abs(da - db) / (1000 * 60 * 60 * 24);
}

function locationDistance(a: IncidentEntry, b: IncidentEntry): number {
  const dlat = a.location.lat - b.location.lat;
  const dlng = a.location.lng - b.location.lng;
  return Math.sqrt(dlat * dlat + dlng * dlng);
}

function isTitleMatch(a: string, b: string): boolean {
  const na = normalizeTitle(a);
  const nb = normalizeTitle(b);
  if (na === nb) return true;
  const wordsA = new Set(na.split(' '));
  const wordsB = new Set(nb.split(' '));
  const intersection = [...wordsA].filter(w => wordsB.has(w) && w.length > 3);
  const union = new Set([...wordsA, ...wordsB]);
  return intersection.length / union.size > 0.6;
}

export function dedupeIncidentsByDateLocationTitle(incidents: IncidentEntry[]): IncidentEntry[] {
  const seen: IncidentEntry[] = [];

  for (const incident of incidents) {
    const isDuplicate = seen.some(s => {
      const sameDate = dateDistance(s.date, incident.date) <= 1;
      const nearbyLocation = locationDistance(s, incident) < 0.5;
      const similarTitle = isTitleMatch(s.title, incident.title);
      return (sameDate && nearbyLocation) || (sameDate && similarTitle);
    });

    if (!isDuplicate) {
      seen.push(incident);
    }
  }

  return seen;
}

export function findPotentialDuplicates(
  incidents: IncidentEntry[],
): Array<{ a: IncidentEntry; b: IncidentEntry; reason: string }> {
  const dupes: Array<{ a: IncidentEntry; b: IncidentEntry; reason: string }> = [];

  for (let i = 0; i < incidents.length; i++) {
    for (let j = i + 1; j < incidents.length; j++) {
      const a = incidents[i];
      const b = incidents[j];
      if (!a || !b) continue;

      if (dateDistance(a.date, b.date) <= 1 && locationDistance(a, b) < 0.5) {
        dupes.push({ a, b, reason: 'Same date and location' });
      } else if (isTitleMatch(a.title, b.title) && a.casualties.killed === b.casualties.killed) {
        dupes.push({ a, b, reason: 'Similar title and identical casualty count' });
      }
    }
  }

  return dupes;
}
