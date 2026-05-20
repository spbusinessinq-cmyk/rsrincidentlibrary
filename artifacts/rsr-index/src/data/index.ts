export * from './types';
export * from './ideologies';
export * from './incidents';
export * from './groups';
export * from './symbols';
export * from './internetCulture';
export * from './caseFiles';
export * from './timeline';
export * from './platforms';
export * from './sources';

import { ideologies } from './ideologies';
import { incidents } from './incidents';
import { groups } from './groups';
import { symbols } from './symbols';
import { internetCulture } from './internetCulture';
import { caseFiles } from './caseFiles';

export function searchAll(query: string) {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  const results: Array<{ type: string; id: string; title: string; summary: string; classification: string }> = [];

  ideologies.forEach(e => {
    if (e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q) || e.tags.some(t => t.includes(q))) {
      results.push({ type: 'ideology', id: e.id, title: e.title, summary: e.summary, classification: e.classification });
    }
  });
  incidents.forEach(e => {
    if (e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q) || e.motive.toLowerCase().includes(q)) {
      results.push({ type: 'incident', id: e.id, title: e.title, summary: e.summary, classification: e.classification });
    }
  });
  groups.forEach(e => {
    if (e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q) || e.tags.some(t => t.includes(q))) {
      results.push({ type: 'group', id: e.id, title: e.title, summary: e.summary, classification: e.classification });
    }
  });
  symbols.forEach(e => {
    if (e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q)) {
      results.push({ type: 'symbol', id: e.id, title: e.title, summary: e.summary, classification: e.classification });
    }
  });
  internetCulture.forEach(e => {
    if (e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q)) {
      results.push({ type: 'internet-culture', id: e.id, title: e.title, summary: e.summary, classification: e.classification });
    }
  });
  caseFiles.forEach(e => {
    if (e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q)) {
      results.push({ type: 'case-file', id: e.id, title: e.title, summary: e.summary, classification: e.classification });
    }
  });

  return results.slice(0, 20);
}

export function getEntryById(id: string) {
  return (
    ideologies.find(e => e.id === id) ||
    incidents.find(e => e.id === id) ||
    groups.find(e => e.id === id) ||
    symbols.find(e => e.id === id) ||
    internetCulture.find(e => e.id === id) ||
    caseFiles.find(e => e.id === id)
  );
}

export function getTotalCounts() {
  return {
    total: ideologies.length + incidents.length + groups.length + symbols.length + internetCulture.length + caseFiles.length,
    ideologies: ideologies.length,
    incidents: incidents.length,
    groups: groups.length,
    symbols: symbols.length,
    internetCulture: internetCulture.length,
    caseFiles: caseFiles.length,
  };
}
