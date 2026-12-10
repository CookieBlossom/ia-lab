'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ChoroplethMap } from '@/components/dashboard/ChoroplethMap';
import { LeftPanel } from '@/components/dashboard/LeftPanel';
import { RightPanel } from '@/components/dashboard/RightPanel';
import { BottomDonuts } from '@/components/dashboard/BottomDonuts';
import { IncidentsTable } from '@/components/records/IncidentsTable';
import { IncidentModal } from '@/components/records/IncidentModal';
import { ImportDrawer } from '@/components/import/ImportDrawer';
import { Card } from '@/components/ui/Card';
import { useAnalytics, type Range } from '@/hooks/useAnalytics';

type TabId = 'dashboard' | 'records';

const RANGES: { value: Range; label: string }[] = [
  { value: '1M', label: '1M' },
  { value: '3M', label: '3M' },
  { value: '6M', label: '6M' },
  { value: '1Y', label: '1Y' },
  { value: '3Y', label: '3Y' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [range, setRange] = useState<Range>('1Y');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const [incidentModalOpen, setIncidentModalOpen] = useState(false);
  const [editingIncident, setEditingIncident] = useState<any>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const { data, loading, error, refetch } = useAnalytics({ range, regionId: selectedRegion || undefined });

  const handleRegenerateSeed = async () => {
    await fetch('/api/seed', { method: 'POST' });
    refetch();
    setRefreshKey((k) => k + 1);
  };

  const handleEditIncident = (incident: any) => {
    setEditingIncident(incident);
    setIncidentModalOpen(true);
  };

  const handleCreateIncident = () => {
    setEditingIncident(null);
    setIncidentModalOpen(true);
  };

  const handleIncidentSaved = () => {
    setRefreshKey((k) => k + 1);
    refetch();
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenImport={() => setImportOpen(true)}
        onRegenerateSeed={handleRegenerateSeed}
        onSearch={setSearchQuery}
      />

      <section className="flex-1 mx-auto w-full max-w-[1600px] px-6 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            {/* Selector de rango temporal */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-lavender-pale">
                  {selectedRegion ? 'Análisis regional' : 'Panel de analítica'}
                </h1>
                <p className="text-sm text-lavender-muted mt-1">
                  {selectedRegion
                    ? 'Filtrado por región seleccionada en el mapa'
                    : 'Visualización consolidada de incidentes criminalísticos'}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-indigo-deep border border-violet-border rounded-lg p-1">
                {RANGES.map((r) => (
                  <button
                    key={r.value}
                    onClick={() => setRange(r.value)}
                    className={
                      'px-3 py-1 rounded-md text-sm font-medium transition-colors ' +
                      (range === r.value
                        ? 'bg-accent-primary text-lavender-pale'
                        : 'text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate')
                    }
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Estado de carga / error */}
            {loading && (
              <div className="grid grid-cols-1 xl:grid-cols-[22%_1fr_25%] gap-4">
                <div className="space-y-4">
                  <SkeletonCard height="h-32" />
                  <SkeletonCard height="h-40" />
                  <SkeletonCard height="h-64" />
                </div>
                <div className="space-y-4">
                  <SkeletonCard height="h-24" />
                  <SkeletonCard height="h-[420px]" />
                </div>
                <div className="space-y-4">
                  <SkeletonCard height="h-48" />
                  <SkeletonCard height="h-40" />
                  <SkeletonCard height="h-40" />
                </div>
              </div>
            )}

            {error && (
              <Card className="border-semantic-alert/50 bg-semantic-alert/10">
                <p className="text-semantic-alert font-medium">Error al cargar datos: {error}</p>
                <button onClick={refetch} className="mt-2 text-sm text-lavender-pale underline">
                  Reintentar
                </button>
              </Card>
            )}

            {/* Dashboard completo */}
            {data && !loading && (
              <>
                <div className="grid grid-cols-1 xl:grid-cols-[22%_1fr_25%] gap-4">
                  <LeftPanel data={data} />

                  <div className="space-y-4">
                    <Card padding="md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-card-title text-lavender-muted">
                            {selectedRegion ? 'Región seleccionada' : 'Todas las regiones'}
                          </p>
                          <p className="text-kpi-hero text-lavender-pale font-mono tabular-nums mt-1">
                            {data.total.toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-label text-lavender-muted">Variación</p>
                          <p
                            className={`text-2xl font-bold font-mono tabular-nums ${
                              data.variation > 0
                                ? 'text-semantic-alert'
                                : data.variation < 0
                                ? 'text-semantic-positive'
                                : 'text-lavender-muted'
                            }`}
                          >
                            {data.variation > 0 ? '+' : ''}
                            {data.variation.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </Card>

                    <ChoroplethMap
                      regionData={data.regionData}
                      selectedRegionId={selectedRegion || undefined}
                      onRegionSelect={setSelectedRegion}
                    />
                  </div>

                  <RightPanel data={data} />
                </div>

                <BottomDonuts data={data} />
              </>
            )}
          </div>
        )}

        {activeTab === 'records' && (
          <IncidentsTable
            searchQuery={searchQuery}
            onEdit={handleEditIncident}
            onCreate={handleCreateIncident}
            refreshKey={refreshKey}
          />
        )}
      </section>

      {/* Modales y Drawers */}
      <IncidentModal
        isOpen={incidentModalOpen}
        onClose={() => setIncidentModalOpen(false)}
        incident={editingIncident}
        onSave={handleIncidentSaved}
      />

      <ImportDrawer
        isOpen={importOpen}
        onClose={() => setImportOpen(false)}
        onSuccess={() => {
          refetch();
          setRefreshKey((k) => k + 1);
        }}
      />
    </main>
  );
}

function SkeletonCard({ height }: { height: string }) {
  return (
    <div
      className={`${height} rounded-xl border border-violet-border bg-indigo-deep skeleton-pulse`}
    />
  );
}