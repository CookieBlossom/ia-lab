'use client';

import { useEffect, useState } from 'react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Edit, Trash2, Plus, ChevronLeft, ChevronRight, Search } from 'lucide-react';

interface Incident {
  id: number;
  caseCode: string;
  occurredAt: string;
  region: { name: string };
  category: { name: string; colorToken: string };
  severity: string;
  status: string;
  estimatedLoss: number | null;
  source: string;
}

interface IncidentsTableProps {
  searchQuery: string;
  onEdit: (incident: Incident) => void;
  onCreate: () => void;
  refreshKey: number; // Para forzar recarga cuando cambia
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  OPEN: { label: 'Abierto', color: 'text-semantic-alert bg-semantic-alert/10' },
  INVESTIGATING: { label: 'En investigación', color: 'text-accent-saturated bg-accent-primary/10' },
  RESOLVED: { label: 'Resuelto', color: 'text-semantic-positive bg-semantic-positive/10' },
};

const SEVERITY_LABELS: Record<string, string> = {
  LOW: 'Baja',
  MEDIUM: 'Media',
  HIGH: 'Alta',
};

export function IncidentsTable({ searchQuery, onEdit, onCreate, refreshKey }: IncidentsTableProps) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 15;

  const fetchIncidents = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (searchQuery) params.set('search', searchQuery);

      const res = await fetch(`/api/incidents?${params.toString()}`);
      if (!res.ok) throw new Error('Error al cargar incidentes');

      const data = await res.json();
      setIncidents(data.incidents);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, [page, searchQuery, refreshKey]);

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este incidente?')) return;
    try {
      await fetch(`/api/incidents/${id}`, { method: 'DELETE' });
      fetchIncidents();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Card padding="md">
      <CardHeader
        title="Incidentes criminalísticos"
        subtitle={`${total.toLocaleString()} registros encontrados`}
        action={
          <button
            onClick={onCreate}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent-primary hover:bg-accent-saturated text-lavender-pale text-sm font-medium transition-colors"
          >
            <Plus className="h-4 w-4" />
            Nuevo incidente
          </button>
        }
      />

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-violet-border">
              <th className="text-left py-3 px-2 text-label text-lavender-muted font-medium">Código</th>
              <th className="text-left py-3 px-2 text-label text-lavender-muted font-medium">Fecha</th>
              <th className="text-left py-3 px-2 text-label text-lavender-muted font-medium">Región</th>
              <th className="text-left py-3 px-2 text-label text-lavender-muted font-medium">Categoría</th>
              <th className="text-left py-3 px-2 text-label text-lavender-muted font-medium">Severidad</th>
              <th className="text-left py-3 px-2 text-label text-lavender-muted font-medium">Estado</th>
              <th className="text-right py-3 px-2 text-label text-lavender-muted font-medium">Pérdida est.</th>
              <th className="text-right py-3 px-2 text-label text-lavender-muted font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-violet-border/50">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td key={j} className="py-3 px-2">
                      <div className="h-4 bg-indigo-slate rounded skeleton-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            ) : incidents.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-lavender-muted">
                  No se encontraron incidentes
                </td>
              </tr>
            ) : (
              incidents.map((inc) => {
                const statusInfo = STATUS_LABELS[inc.status] || STATUS_LABELS.OPEN;
                return (
                  <tr
                    key={inc.id}
                    className="border-b border-violet-border/50 hover:bg-indigo-slate/50 transition-colors"
                  >
                    <td className="py-3 px-2 font-mono text-xs text-lavender-pale">
                      {inc.caseCode}
                    </td>
                    <td className="py-3 px-2 text-lavender-muted">
                      {new Date(inc.occurredAt).toLocaleDateString('es-ES')}
                    </td>
                    <td className="py-3 px-2 text-lavender-pale">{inc.region.name}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: inc.category.colorToken }}
                        />
                        <span className="text-lavender-pale">{inc.category.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-lavender-muted">
                      {SEVERITY_LABELS[inc.severity] || inc.severity}
                    </td>
                    <td className="py-3 px-2">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium ${statusInfo.color}`}
                      >
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right font-mono tabular-nums text-lavender-pale">
                      {inc.estimatedLoss ? `$${inc.estimatedLoss.toLocaleString()}` : '—'}
                    </td>
                    <td className="py-3 px-2 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onEdit(inc)}
                          className="p-1.5 rounded-md text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate transition-colors"
                          title="Editar"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(inc.id)}
                          className="p-1.5 rounded-md text-lavender-muted hover:text-semantic-alert hover:bg-semantic-alert/10 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-violet-border">
          <p className="text-xs text-lavender-muted">
            Página {page} de {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-violet-border text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-violet-border text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}