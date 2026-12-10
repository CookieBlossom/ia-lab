'use client';

import { Card, CardHeader } from '@/components/ui/Card';
import type { AnalyticsData } from '@/hooks/useAnalytics';

interface RightPanelProps {
  data: AnalyticsData;
}

// Sparkline SVG simple (sin dependencias extra)
function Sparkline({ values, color }: { values: number[]; color: string }) {
  if (values.length === 0) return null;
  
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const width = 200;
  const height = 40;
  const step = width / (values.length - 1);

  const points = values
    .map((v, i) => `${i * step},${height - ((v - min) / range) * height}`)
    .join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-10">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RightPanel({ data }: RightPanelProps) {
  const { topCategories, total } = data;
  const top3 = topCategories.slice(0, 3);
  const maxCount = top3[0]?.count || 1;

  // Generar sparklines simulados (en producción vendrían de /api/analytics con series temporales)
  const sparklineData = top3.map((cat) => ({
    ...cat,
    values: Array.from({ length: 12 }, () => Math.floor(cat.count / 12 + (Math.random() - 0.5) * cat.count * 0.3)),
  }));

  return (
    <aside className="space-y-4">
      {/* Barras comparativas top 3 */}
      <Card padding="md">
        <CardHeader title="Top 3 categorías" subtitle="Distribución relativa" />
        <div className="space-y-3">
          {top3.map((cat) => {
            const pct = (cat.count / maxCount) * 100;
            const pctOfTotal = total > 0 ? (cat.count / total) * 100 : 0;
            return (
              <div key={cat.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-lavender-pale">{cat.name}</span>
                  <span className="text-xs font-mono tabular-nums text-lavender-muted">
                    {pctOfTotal.toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 bg-indigo-slate rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: cat.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Sparklines de tendencia */}
      <Card padding="md">
        <CardHeader title="Tendencia (12 meses)" subtitle="Evolución temporal" />
        <div className="space-y-3">
          {sparklineData.slice(0, 2).map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-sm text-lavender-pale">{cat.name}</span>
                </div>
                <span className="text-xs font-mono tabular-nums text-lavender-muted">
                  {cat.count.toLocaleString()}
                </span>
              </div>
              <Sparkline values={cat.values} color={cat.color} />
            </div>
          ))}
        </div>
      </Card>

      {/* Burbujas de zonas críticas */}
      <Card padding="md">
        <CardHeader title="Zonas críticas" subtitle="Por intensidad de casos" />
        <div className="flex flex-wrap gap-2">
          {data.regionData
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, 5)
            .map((region) => {
              const size = 40 + region.percentage * 0.4;
              return (
                <div
                  key={region.regionId}
                  className="flex items-center justify-center rounded-full border-2 border-accent-saturated/50 bg-accent-primary/20"
                  style={{ width: size, height: size }}
                  title={`${region.regionId}: ${region.count} casos`}
                >
                  <span className="text-xs font-mono tabular-nums text-lavender-pale">
                    {region.percentage}%
                  </span>
                </div>
              );
            })}
        </div>
      </Card>
    </aside>
  );
}