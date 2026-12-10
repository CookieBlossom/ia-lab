'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface Region {
  id: string;
  name: string;
}

interface Category {
  id: string;
  name: string;
  colorToken: string;
}

interface Incident {
  id?: number;
  caseCode: string;
  occurredAt: string;
  regionId: string;
  categoryId: string;
  severity: string;
  status: string;
  estimatedLoss?: number | null;
}

interface IncidentModalProps {
  isOpen: boolean;
  onClose: () => void;
  incident?: Incident | null;
  onSave: () => void;
}

export function IncidentModal({ isOpen, onClose, incident, onSave }: IncidentModalProps) {
  const [regions, setRegions] = useState<Region[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<Incident>({
    caseCode: '',
    occurredAt: new Date().toISOString().split('T')[0],
    regionId: '',
    categoryId: '',
    severity: 'MEDIUM',
    status: 'OPEN',
    estimatedLoss: null,
  });

  useEffect(() => {
    if (isOpen) {
      fetchCatalogs();
      if (incident) {
        setFormData({
          ...incident,
          occurredAt: new Date(incident.occurredAt).toISOString().split('T')[0],
        });
      } else {
        setFormData({
          caseCode: `CRM-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
          occurredAt: new Date().toISOString().split('T')[0],
          regionId: '',
          categoryId: '',
          severity: 'MEDIUM',
          status: 'OPEN',
          estimatedLoss: null,
        });
      }
    }
  }, [isOpen, incident]);

  const fetchCatalogs = async () => {
    try {
      const [regionsRes, categoriesRes] = await Promise.all([
        fetch('/api/catalogs/regions'),
        fetch('/api/catalogs/categories'),
      ]);
      const regionsData = await regionsRes.json();
      const categoriesData = await categoriesRes.json();
      setRegions(regionsData);
      setCategories(categoriesData);
    } catch (err) {
      console.error('Error cargando catálogos:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const url = incident?.id ? `/api/incidents/${incident.id}` : '/api/incidents';
      const method = incident?.id ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Error al guardar');
      }

      onSave();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-indigo-deep border border-violet-border rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-violet-border">
          <h2 className="text-lg font-semibold text-lavender-pale">
            {incident?.id ? 'Editar incidente' : 'Nuevo incidente'}
          </h2>
          <button
            onClick={onClose}
            className="text-lavender-muted hover:text-lavender-pale transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <div className="p-3 rounded-md bg-semantic-alert/10 border border-semantic-alert/50 text-semantic-alert text-sm">
              {error}
            </div>
          )}

          {/* Código de caso */}
          <div>
            <label className="block text-sm font-medium text-lavender-pale mb-1.5">
              Código de caso
            </label>
            <input
              type="text"
              value={formData.caseCode}
              onChange={(e) => setFormData({ ...formData, caseCode: e.target.value })}
              required
              className="w-full px-3 py-2 rounded-md bg-indigo-slate border border-violet-border text-lavender-pale placeholder:text-lavender-muted focus:outline-none focus:ring-2 focus:ring-accent-primary"
              placeholder="CRM-2026-00123"
            />
          </div>

          {/* Fecha */}
          <div>
            <label className="block text-sm font-medium text-lavender-pale mb-1.5">
              Fecha de ocurrencia
            </label>
            <input
              type="date"
              value={formData.occurredAt}
              onChange={(e) => setFormData({ ...formData, occurredAt: e.target.value })}
              required
              className="w-full px-3 py-2 rounded-md bg-indigo-slate border border-violet-border text-lavender-pale focus:outline-none focus:ring-2 focus:ring-accent-primary"
            />
          </div>

          {/* Región */}
          <div>
            <label className="block text-sm font-medium text-lavender-pale mb-1.5">
              Región
            </label>
            <select
              value={formData.regionId}
              onChange={(e) => setFormData({ ...formData, regionId: e.target.value })}
              required
              className="w-full px-3 py-2 rounded-md bg-indigo-slate border border-violet-border text-lavender-pale focus:outline-none focus:ring-2 focus:ring-accent-primary"
            >
              <option value="">Seleccionar región...</option>
              {regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-lavender-pale mb-1.5">
              Categoría
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              required
              className="w-full px-3 py-2 rounded-md bg-indigo-slate border border-violet-border text-lavender-pale focus:outline-none focus:ring-2 focus:ring-accent-primary"
            >
              <option value="">Seleccionar categoría...</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Severidad y Estado */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-lavender-pale mb-1.5">
                Severidad
              </label>
              <select
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                className="w-full px-3 py-2 rounded-md bg-indigo-slate border border-violet-border text-lavender-pale focus:outline-none focus:ring-2 focus:ring-accent-primary"
              >
                <option value="LOW">Baja</option>
                <option value="MEDIUM">Media</option>
                <option value="HIGH">Alta</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-lavender-pale mb-1.5">
                Estado
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 rounded-md bg-indigo-slate border border-violet-border text-lavender-pale focus:outline-none focus:ring-2 focus:ring-accent-primary"
              >
                <option value="OPEN">Abierto</option>
                <option value="INVESTIGATING">En investigación</option>
                <option value="RESOLVED">Resuelto</option>
              </select>
            </div>
          </div>

          {/* Pérdida estimada */}
          <div>
            <label className="block text-sm font-medium text-lavender-pale mb-1.5">
              Pérdida estimada ($)
            </label>
            <input
              type="number"
              value={formData.estimatedLoss || ''}
              onChange={(e) =>
                setFormData({ ...formData, estimatedLoss: e.target.value ? parseFloat(e.target.value) : null })
              }
              min="0"
              step="0.01"
              className="w-full px-3 py-2 rounded-md bg-indigo-slate border border-violet-border text-lavender-pale placeholder:text-lavender-muted focus:outline-none focus:ring-2 focus:ring-accent-primary"
              placeholder="0.00"
            />
          </div>

          {/* Botones */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-violet-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md border border-violet-border text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate text-sm font-medium transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-md bg-accent-primary hover:bg-accent-saturated text-lavender-pale text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Guardando...' : incident?.id ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}