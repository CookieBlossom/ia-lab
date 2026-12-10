'use client';

import { useEffect, useState, useRef } from 'react';
import * as d3Geo from 'd3-geo';
import * as topojson from 'topojson-client';
import { Card, CardHeader } from '@/components/ui/Card';
import type { RegionMetric } from '@/hooks/useAnalytics';

interface ChoroplethMapProps {
  regionData: RegionMetric[];
  selectedRegionId?: string;
  onRegionSelect: (regionId: string | null) => void;
}

interface StateFeature {
  type: 'Feature';
  id: string;
  properties: { name: string };
  geometry: any;
}

// Nombres de estados (fallback si el TopoJSON no los trae)
const STATE_NAMES: Record<string, string> = {
  '01': 'Alabama', '02': 'Alaska', '04': 'Arizona', '05': 'Arkansas', '06': 'California',
  '08': 'Colorado', '09': 'Connecticut', '10': 'Delaware', '11': 'District of Columbia',
  '12': 'Florida', '13': 'Georgia', '15': 'Hawaii', '16': 'Idaho', '17': 'Illinois',
  '18': 'Indiana', '19': 'Iowa', '20': 'Kansas', '21': 'Kentucky', '22': 'Louisiana',
  '23': 'Maine', '24': 'Maryland', '25': 'Massachusetts', '26': 'Michigan', '27': 'Minnesota',
  '28': 'Mississippi', '29': 'Missouri', '30': 'Montana', '31': 'Nebraska', '32': 'Nevada',
  '33': 'New Hampshire', '34': 'New Jersey', '35': 'New Mexico', '36': 'New York',
  '37': 'North Carolina', '38': 'North Dakota', '39': 'Ohio', '40': 'Oklahoma', '41': 'Oregon',
  '42': 'Pennsylvania', '44': 'Rhode Island', '45': 'South Carolina', '46': 'South Dakota',
  '47': 'Tennessee', '48': 'Texas', '49': 'Utah', '50': 'Vermont', '51': 'Virginia',
  '53': 'Washington', '54': 'West Virginia', '55': 'Wisconsin', '56': 'Wyoming',
};

// Interpolación de color: #2A2344 (0%) → #5B21B6 (50%) → #A855F7 (100%)
function getColorForPercentage(pct: number): string {
  const stops = [
    { pct: 0, r: 42, g: 35, b: 68 },    // #2A2344
    { pct: 50, r: 91, g: 33, b: 182 },  // #5B21B6
    { pct: 100, r: 168, g: 85, b: 247 }, // #A855F7
  ];
  
  const lower = stops.filter(s => s.pct <= pct).pop() || stops[0];
  const upper = stops.filter(s => s.pct >= pct)[0] || stops[stops.length - 1];
  
  if (lower.pct === upper.pct) return `rgb(${lower.r}, ${lower.g}, ${lower.b})`;
  
  const t = (pct - lower.pct) / (upper.pct - lower.pct);
  const r = Math.round(lower.r + (upper.r - lower.r) * t);
  const g = Math.round(lower.g + (upper.g - lower.g) * t);
  const b = Math.round(lower.b + (upper.b - lower.b) * t);
  
  return `rgb(${r}, ${g}, ${b})`;
}

export function ChoroplethMap({ regionData, selectedRegionId, onRegionSelect }: ChoroplethMapProps) {
  const [features, setFeatures] = useState<StateFeature[]>([]);
  const [hoveredRegion, setHoveredRegion] = useState<{ id: string; x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Cargar TopoJSON una vez
  useEffect(() => {
    fetch('/maps/us-states.json')
      .then((res) => res.json())
      .then((topology: any) => {
        const geojson = topojson.feature(topology, topology.objects.states) as any;
        setFeatures(geojson.features);
      })
      .catch((err) => console.error('Error cargando mapa:', err));
  }, []);

  // Mapa de regiónId → métrica
  const metricsByRegion = new Map(regionData.map((r) => [r.regionId, r]));

  // Proyección d3
  const projection = d3Geo.geoAlbersUsa().scale(1000).translate([480, 300]);
  const pathGenerator = d3Geo.geoPath().projection(projection);

  const hoveredMetric = hoveredRegion ? metricsByRegion.get(hoveredRegion.id) : null;
  const hoveredName = hoveredRegion ? STATE_NAMES[hoveredRegion.id] || hoveredRegion.id : '';
  const totalCases = regionData.reduce((acc, r) => acc + r.count, 0);

  return (
    <Card padding="md" className="relative">
      <CardHeader
        title={selectedRegionId ? `Región: ${STATE_NAMES[selectedRegionId] || selectedRegionId}` : 'Todas las regiones'}
        subtitle="Haz clic en un estado para filtrar"
        action={
          selectedRegionId ? (
            <button
              onClick={() => onRegionSelect(null)}
              className="text-xs text-lavender-muted hover:text-lavender-pale underline"
            >
              Limpiar filtro
            </button>
          ) : null
        }
      />

      <div ref={containerRef} className="relative w-full aspect-[16/10] bg-obsidian/40 rounded-lg overflow-hidden">
        <svg viewBox="0 0 960 600" className="w-full h-full">
          {features.map((feature) => {
            const regionId = feature.id.padStart(2, '0');
            const metric = metricsByRegion.get(regionId);
            const percentage = metric?.percentage || 0;
            const isSelected = selectedRegionId === regionId;
            const isHovered = hoveredRegion?.id === regionId;

            const path = pathGenerator(feature as any);
            if (!path) return null;

            return (
              <path
                key={regionId}
                d={path}
                fill={getColorForPercentage(percentage)}
                stroke={isSelected ? '#C4B5FD' : isHovered ? '#C4B5FD' : '#1B182E'}
                strokeWidth={isSelected || isHovered ? 2 : 0.5}
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={(e) => {
                  const rect = containerRef.current?.getBoundingClientRect();
                  if (rect) {
                    setHoveredRegion({
                      id: regionId,
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                    });
                  }
                }}
                onMouseMove={(e) => {
                  const rect = containerRef.current?.getBoundingClientRect();
                  if (rect) {
                    setHoveredRegion({
                      id: regionId,
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                    });
                  }
                }}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => onRegionSelect(isSelected ? null : regionId)}
              />
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoveredRegion && hoveredMetric && (
          <div
            className="absolute pointer-events-none bg-indigo-deep border border-violet-border rounded-lg px-3 py-2 shadow-xl z-10"
            style={{
              left: hoveredRegion.x + 12,
              top: hoveredRegion.y + 12,
            }}
          >
            <p className="text-sm font-semibold text-lavender-pale">{hoveredName}</p>
            <p className="text-xs text-lavender-muted mt-1">
              Casos: <span className="text-lavender-pale font-mono tabular-nums">{hoveredMetric.count.toLocaleString()}</span>
            </p>
            <p className="text-xs text-lavender-muted">
              Intensidad: <span className="text-accent-saturated font-mono tabular-nums">{hoveredMetric.percentage}%</span>
            </p>
            <p className="text-xs text-lavender-muted">
              del total: <span className="text-lavender-pale font-mono tabular-nums">
                {totalCases > 0 ? ((hoveredMetric.count / totalCases) * 100).toFixed(1) : 0}%
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Leyenda */}
      <div className="mt-3 flex items-center gap-3">
        <span className="text-label text-lavender-muted">0%</span>
        <div
          className="flex-1 h-2 rounded-full"
          style={{
            background: 'linear-gradient(to right, #2A2344, #5B21B6, #A855F7)',
          }}
        />
        <span className="text-label text-lavender-muted">100%</span>
      </div>
    </Card>
  );
}