'use client';

import { useEffect, useState, useCallback } from 'react';

export type Range = '1M' | '3M' | '6M' | '1Y' | '3Y';

export interface RegionMetric {
  regionId: string;
  count: number;
  percentage: number; // 0-100 para escala de color
}

export interface CategoryMetric {
  id: string;
  name: string;
  count: number;
  color: string;
}

export interface StatusMetric {
  status: string;
  count: number;
  percentage: number;
}

export interface AnalyticsData {
  total: number;
  variation: number;
  regionData: RegionMetric[];
  topCategories: CategoryMetric[];
  statusData: StatusMetric[];
}

interface UseAnalyticsOptions {
  range: Range;
  regionId?: string;
}

export function useAnalytics({ range, regionId }: UseAnalyticsOptions) {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ range });
      if (regionId) params.set('regionId', regionId);
      
      const res = await fetch(`/api/analytics?${params.toString()}`);
      if (!res.ok) throw new Error('Error al cargar métricas');
      
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, [range, regionId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}