import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import type { IncidentEntry } from '@/data/types';

interface Props {
  incidents: IncidentEntry[];
  victimMode: boolean;
}

const TYPE_COLORS: Record<string, string> = {
  SCHOOL_SHOOTING: '#ef4444',
  MASS_SHOOTING: '#dc2626',
  HATE_ATTACK: '#f97316',
  RELIGIOUS_SITE: '#a855f7',
  POLITICAL_VIOLENCE: '#ec4899',
  VEHICLE_ATTACK: '#f59e0b',
  PREVENTED_PLOT: '#22c55e',
  IDEOLOGICAL_VIOLENCE: '#ef4444',
};

export function MapView({ incidents, victimMode }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<ReturnType<typeof import('leaflet').map> | null>(null);

  useEffect(() => {
    let L: typeof import('leaflet');
    let mounted = true;

    const init = async () => {
      L = (await import('leaflet')).default;

      // Fix default icon
      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: '',
        iconUrl: '',
        shadowUrl: '',
      });

      if (!containerRef.current || !mounted) return;

      const map = L.map(containerRef.current, {
        center: [30, 0],
        zoom: 2,
        zoomControl: true,
        scrollWheelZoom: true,
      });
      mapRef.current = map;

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CartoDB</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      incidents.forEach(inc => {
        const color = TYPE_COLORS[inc.type] || '#94a3b8';
        const marker = L.circleMarker([inc.location.lat, inc.location.lng], {
          radius: Math.max(6, Math.min(18, 6 + (inc.casualties.killed / 5))),
          fillColor: color,
          fillOpacity: 0.85,
          color: '#000',
          weight: 1.5,
        });

        const popupContent = victimMode
          ? `<div style="background:#0f1117;border:1px solid #1e293b;padding:12px;border-radius:2px;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#e2e8f0;min-width:220px">
              <div style="color:#10b981;font-size:9px;letter-spacing:2px;margin-bottom:6px">VICTIM-CENTERED VIEW</div>
              <div style="font-weight:700;font-size:12px;margin-bottom:4px">${inc.title}</div>
              <div style="color:#94a3b8;margin-bottom:8px">${inc.date} — ${inc.location.city}, ${inc.location.country}</div>
              <div style="color:#ef4444;margin-bottom:8px">${inc.casualties.killed} killed • ${inc.casualties.injured} injured</div>
              <div style="color:#94a3b8;font-size:10px;line-height:1.6">${inc.victimCenteredNote}</div>
            </div>`
          : `<div style="background:#0f1117;border:1px solid #1e293b;padding:12px;border-radius:2px;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#e2e8f0;min-width:220px">
              <div style="font-weight:700;font-size:12px;margin-bottom:4px">${inc.title}</div>
              <div style="color:#94a3b8;margin-bottom:4px">${inc.date} — ${inc.location.city}, ${inc.location.country}</div>
              <div style="color:#ef4444;margin-bottom:8px">${inc.casualties.killed} killed • ${inc.casualties.injured} injured</div>
              <div style="color:#94a3b8;font-size:10px;margin-bottom:4px"><strong>Motive:</strong> ${inc.motive}</div>
              <div style="font-size:10px;color:#94a3b8">${inc.summary.substring(0, 180)}...</div>
            </div>`;

        marker.bindPopup(popupContent, {
          maxWidth: 300,
          className: 'rsr-popup',
        });
        marker.addTo(map);
      });
    };

    init();

    return () => {
      mounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [incidents, victimMode]);

  return (
    <div ref={containerRef} className="w-full h-full" style={{ minHeight: 400 }} />
  );
}
