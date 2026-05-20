import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import type { IncidentEntry } from '@/data/types';

interface Props {
  incidents: IncidentEntry[];
  victimCentered?: boolean;
  height?: string;
  /** @deprecated use victimCentered */
  victimMode?: boolean;
}

const TYPE_COLORS: Record<string, string> = {
  SCHOOL_SHOOTING: '#ef4444',
  MASS_SHOOTING: '#dc2626',
  HATE_ATTACK: '#f97316',
  RELIGIOUS_SITE: '#a855f7',
  POLITICAL_VIOLENCE: '#ec4899',
  VEHICLE_ATTACK: '#f59e0b',
  PREVENTED_PLOT: '#16a34a',
  IDEOLOGICAL_VIOLENCE: '#ef4444',
};

export function MapView({ incidents, victimCentered, victimMode, height = '520px' }: Props) {
  const isVictimCentered = victimCentered ?? victimMode ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<ReturnType<typeof import('leaflet').map> | null>(null);

  useEffect(() => {
    let L: typeof import('leaflet');
    let mounted = true;

    const init = async () => {
      L = (await import('leaflet')).default;

      // Fix default icon paths
      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      L.Icon.Default.mergeOptions({ iconRetinaUrl: '', iconUrl: '', shadowUrl: '' });

      if (!containerRef.current || !mounted) return;

      const worldBounds = L.latLngBounds(
        L.latLng(-85, -180),
        L.latLng(85, 180)
      );

      const map = L.map(containerRef.current, {
        center: [39, -98],
        zoom: 3,
        minZoom: 2,
        maxZoom: 12,
        zoomControl: true,
        scrollWheelZoom: true,
        worldCopyJump: false,
        maxBounds: worldBounds,
        maxBoundsViscosity: 1.0,
      });
      mapRef.current = map;

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 12,
        noWrap: true,
      }).addTo(map);

      incidents.forEach(inc => {
        const color = TYPE_COLORS[inc.type] ?? '#94a3b8';
        const marker = L.circleMarker([inc.location.lat, inc.location.lng], {
          radius: Math.max(6, Math.min(18, 6 + (inc.casualties.killed / 5))),
          fillColor: color,
          fillOpacity: 0.8,
          color: '#fff',
          weight: 2,
        });

        const baseStyle = 'font-family:system-ui,sans-serif;font-size:12px;min-width:220px;max-width:300px;';

        const popupContent = isVictimCentered
          ? `<div style="${baseStyle}padding:12px;">
              <div style="font-size:9px;letter-spacing:2px;color:#15803d;font-weight:700;margin-bottom:6px;text-transform:uppercase;">Victim-Centered View</div>
              <div style="font-weight:700;font-size:13px;margin-bottom:4px;color:#0f172a;">${inc.location.city}${inc.location.state ? ', ' + inc.location.state : ''}, ${inc.location.country}</div>
              <div style="color:#64748b;margin-bottom:8px;font-size:11px;">${inc.date}</div>
              <div style="color:#dc2626;margin-bottom:8px;font-weight:600;">${inc.casualties.killed} killed &bull; ${inc.casualties.injured} injured</div>
              <div style="color:#475569;font-size:11px;line-height:1.6;">${inc.victimCenteredNote}</div>
            </div>`
          : `<div style="${baseStyle}padding:12px;">
              <div style="font-weight:700;font-size:13px;margin-bottom:4px;color:#0f172a;">${inc.title}</div>
              <div style="color:#64748b;margin-bottom:6px;font-size:11px;">${inc.date} &mdash; ${inc.location.city}${inc.location.state ? ', ' + inc.location.state : ''}</div>
              <div style="color:#dc2626;margin-bottom:8px;font-weight:600;">${inc.casualties.killed} killed &bull; ${inc.casualties.injured} injured</div>
              <div style="color:#475569;font-size:11px;margin-bottom:4px;"><strong>Ideology:</strong> ${inc.ideology}</div>
              <div style="font-size:11px;color:#64748b;line-height:1.5;">${inc.summary.substring(0, 180)}...</div>
            </div>`;

        marker.bindPopup(popupContent, { maxWidth: 320 });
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
  }, [incidents, isVictimCentered]);

  return (
    <div ref={containerRef} className="w-full" style={{ height }} />
  );
}
