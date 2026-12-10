'use client';

import { Card } from '@/components/ui/Card';
import type { AnalyticsData } from '@/hooks/useAnalytics';

interface BottomDonutsProps {
  data: AnalyticsData;
}

interface DonutProps {
  label: string;
  value: number; // 0-100
  color: string;
  subtitle: string;
}

function Donut({ label, value, color, subtitle }: DonutProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <Card padding="md" className="flex flex-col items-center text-center">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="transform -rotate-90">
          {/* Fondo */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#24203D"
            strokeWidth="8"
          />
          {/* Progreso */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold font-mono tabular-nums text-lavender-pale">
            {value}%
          </span>
        </div>
      </div>
      <p className="text-sm font-semibold text-lavender-pale mt-3">{label}</p>
      <p className="text-xs text-lavender-muted mt-0.5">{subtitle}</p>
    </Card>
  );
}

export function BottomDonuts({ data }: BottomDonutsProps) {
  const { total, statusData } = data;

  // Calcular métricas para los 4 donuts
  const resolvedCount = statusData.find((s) => s.status === 'RESOLVED')?.count || 0;
  const investigatingCount = statusData.find((s) => s.status === 'INVESTIGATING')?.count || 0;
  const openCount = statusData.find((s) => s.status === 'OPEN')?.count || 0;

  const resolutionRate = total > 0 ? Math.round((resolvedCount / total) * 100) : 0;
  const investigationRate = total > 0 ? Math.round((investigatingCount / total) * 100) : 0;
  const openRate = total > 0 ? Math.round((openCount / total) * 100) : 0;
  
  // Recidivencia simulada (en producción vendría de un campo específico)
  const recidivismRate = Math.round(25 + Math.random() * 15);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Donut
        label="Tasa de resolución"
        value={resolutionRate}
        color="#2DD4BF"
        subtitle={`${resolvedCount.toLocaleString()} casos`}
      />
      <Donut
        label="En investigación"
        value={investigationRate}
        color="#7C3AED"
        subtitle={`${investigatingCount.toLocaleString()} casos`}
      />
      <Donut
        label="Casos abiertos"
        value={openRate}
        color="#FB7185"
        subtitle={`${openCount.toLocaleString()} casos`}
      />
      <Donut
        label="Reincidencia estimada"
        value={recidivismRate}
        color="#FBBF24"
        subtitle="Indicador referencial"
      />
    </div>
  );
}