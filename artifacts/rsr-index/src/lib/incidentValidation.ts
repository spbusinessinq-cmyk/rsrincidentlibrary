import type { IncidentEntry } from '../data/types';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateIncidentRecord(incident: IncidentEntry): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!incident.id || !/^inc-[a-z0-9-]+$/.test(incident.id)) {
    errors.push(`Invalid id format: "${incident.id}" — must be "inc-" followed by lowercase alphanumeric and hyphens`);
  }

  if (!incident.title || incident.title.length < 10) {
    errors.push('Title too short — must be at least 10 characters');
  }

  if (!incident.date || !/^\d{4}-\d{2}-\d{2}$/.test(incident.date)) {
    errors.push(`Invalid date format: "${incident.date}" — must be YYYY-MM-DD`);
  } else {
    const d = new Date(incident.date);
    if (isNaN(d.getTime())) {
      errors.push(`Invalid date: "${incident.date}"`);
    }
    if (d.getFullYear() < 1900 || d.getFullYear() > new Date().getFullYear() + 1) {
      errors.push(`Date year out of expected range: ${d.getFullYear()}`);
    }
  }

  if (!incident.location.city) {
    errors.push('Missing location.city');
  }

  if (!incident.location.country) {
    errors.push('Missing location.country');
  }

  if (typeof incident.location.lat !== 'number' || incident.location.lat < -90 || incident.location.lat > 90) {
    errors.push(`Invalid latitude: ${incident.location.lat}`);
  }

  if (typeof incident.location.lng !== 'number' || incident.location.lng < -180 || incident.location.lng > 180) {
    errors.push(`Invalid longitude: ${incident.location.lng}`);
  }

  if (incident.location.lat === 0 && incident.location.lng === 0) {
    warnings.push('Location is (0,0) — likely a placeholder coordinate');
  }

  if (incident.casualties.killed < 0) {
    errors.push('casualties.killed cannot be negative');
  }

  if (incident.casualties.injured < 0) {
    errors.push('casualties.injured cannot be negative');
  }

  if (!incident.summary || incident.summary.length < 30) {
    errors.push('Summary too short — must be at least 30 characters');
  }

  if (!incident.motive || incident.motive.length < 10) {
    errors.push('Motive field too short');
  }

  if (incident.confidenceScore < 0 || incident.confidenceScore > 100) {
    errors.push(`confidenceScore must be 0–100, got ${incident.confidenceScore}`);
  }

  if (!incident.victimCenteredNote || incident.victimCenteredNote.length < 20) {
    warnings.push('victimCenteredNote is missing or very short — victim-centered documentation required');
  }

  if (incident.warningSignsObserved.length === 0) {
    warnings.push('No warning signs documented — add "No documented warning signs" if truly absent');
  }

  if (incident.preventionLessons.length === 0) {
    warnings.push('No prevention lessons documented');
  }

  if (incident.sourceCount < 1) {
    warnings.push('sourceCount is 0 — at least one source should be referenced');
  }

  const namePatterns = [
    /\b[A-Z][a-z]+ [A-Z][a-z]+\b/,
  ];

  const suspectGlorificationTerms = ['hero', 'genius', 'legendary', 'iconic', 'brilliant shooter'];
  for (const term of suspectGlorificationTerms) {
    if (incident.summary.toLowerCase().includes(term) || incident.title.toLowerCase().includes(term)) {
      errors.push(`Potential glorification language detected: "${term}"`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function validateAllIncidents(incidents: IncidentEntry[]): {
  passCount: number;
  failCount: number;
  results: Array<{ id: string; result: ValidationResult }>;
} {
  const results = incidents.map(inc => ({
    id: inc.id,
    result: validateIncidentRecord(inc),
  }));

  return {
    passCount: results.filter(r => r.result.valid).length,
    failCount: results.filter(r => !r.result.valid).length,
    results,
  };
}
