'use client';

import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Activity, TrendingUp, TrendingDown } from 'lucide-react';
import type { AnalyticsData } from '@/hooks/useAnalytics';

interface LeftPanelProps {
  data: AnalyticsData;
}

export function LeftPanel({ data }: LeftPanelProps) {
  const { total, variation, topCategories } = data;

  // Los 2 delitos principales para burbujas comparativas
  const top2 = topCategories.slice(0, 2);
  const maxCount = top2[0]?.count || 1;

  return (
    <aside className="space-y-4">
      {/* KPI Protagonista */}
      <Card padding="md">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="h-4 w-4 text-accent-primary" />
          <p className="text-card-title text-lavender-pale">Total de casos</p>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-kpi-hero text-lavender-pale font-mono tabular-nums">
            {total.toLocaleString()}
          </p>
          <Badge value={variation} size="md" />
        </div>
        <p className="text-label text-lavender-muted mt-2">
          {variation > 0 ? 'Incremento' : variation < 0 ? 'Reducción' : 'Sin cambio'} vs. periodo anterior
        </p>
      </Card>

      {/* Burbujas comparativas top 2 */}
      <Card padding="md">
        <CardHeader title="Delitos principales" subtitle="Comparativa de los 2 más frecuentes" />
        <div className="space-y-3">
          {top2.map((cat, idx) => {
            const sizePct = (cat.count / maxCount) * 100;
            const Icon = idx === 0 ? TrendingUp : TrendingDown;
            return (
              <div key={cat.id} className="flex items-center gap-3">
                <div
                  className="relative flex items-center justify-center rounded-full shrink-0"
                  style={{
                    width: 48 + sizePct * 0.4,
                    height: 48 + sizePct * 0.4,
                    backgroundColor: cat.color + '22',
                    border: `2px solid ${cat.color}`,
                  }}
                >
                  <Icon className="h-5 w-5" style={{ color: cat.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-lavender-pale truncate">{cat.name}</p>
                  <p className="text-xs text-lavender-muted font-mono tabular-nums">
                    {cat.count.toLocaleString()} casos
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Lista de categorías con deltas */}
      <Card padding="md">
        <CardHeader title="Categorías delictivas" subtitle="Ranking por incidencia" />
        <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
          {topCategories.map((cat, idx) => {
            // Delta simulado respecto al promedio (en producción vendría del API)
            const avg = total / topCategories.length;
            const delta = ((cat.count - avg) / avg) * 100;
            return (
              <div
                key={cat.id}
                className="flex items-center justify-between py-2 px-2 rounded-md hover:bg-indigo-slate transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-label text-lavender-muted font-mono w-5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-sm text-lavender-pale truncate">{cat.name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono tabular-nums text-lavender-muted">
                    {cat.count.toLocaleString()}
                  </span>
                  <Badge value={delta} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </aside>
  );
}