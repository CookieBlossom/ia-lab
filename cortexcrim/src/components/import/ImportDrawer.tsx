'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import { X, Upload, FileText, CheckCircle, AlertCircle, Database } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface ImportDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface ParsedRow {
  caseCode: string;
  occurredAt: string;
  regionId: string;
  categoryId: string;
  severity: string;
  status: string;
  estimatedLoss?: number;
}

interface ValidationResult {
  valid: ParsedRow[];
  invalid: { row: number; errors: string[] }[];
}

export function ImportDrawer({ isOpen, onClose, onSuccess }: ImportDrawerProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<ValidationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      parseFile(selectedFile);
    }
  };

  const parseFile = (file: File) => {
    setError(null);
    setPreview(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const valid: ParsedRow[] = [];
        const invalid: { row: number; errors: string[] }[] = [];

        results.data.forEach((row: any, index: number) => {
          const errors: string[] = [];

          if (!row.caseCode) errors.push('Falta código de caso');
          if (!row.occurredAt) errors.push('Falta fecha');
          if (!row.regionId) errors.push('Falta región');
          if (!row.categoryId) errors.push('Falta categoría');

          if (errors.length > 0) {
            invalid.push({ row: index + 2, errors });
          } else {
            valid.push({
              caseCode: row.caseCode,
              occurredAt: row.occurredAt,
              regionId: row.regionId,
              categoryId: row.categoryId,
              severity: row.severity || 'MEDIUM',
              status: row.status || 'OPEN',
              estimatedLoss: row.estimatedLoss ? parseFloat(row.estimatedLoss) : null,
            });
          }
        });

        setPreview({ valid, invalid });
      },
      error: (err) => {
        setError(`Error al parsear archivo: ${err.message}`);
      },
    });
  };

  const handleImport = async () => {
    if (!preview || !file) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch('/api/incidents/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          totalRows: preview.valid.length,
          incidents: preview.valid,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Error al importar');
      }

      const data = await res.json();
      setSuccess(`✅ ${data.imported} incidentes importados correctamente`);
      onSuccess();
      
      // Limpiar después de 2 segundos
      setTimeout(() => {
        setFile(null);
        setPreview(null);
        setSuccess(null);
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSynthetic = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      if (!res.ok) throw new Error('Error al generar datos');

      const data = await res.json();
      setSuccess(`✅ ${data.message}`);
      onSuccess();

      setTimeout(() => {
        setSuccess(null);
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadTemplate = () => {
    const template = `caseCode,occurredAt,regionId,categoryId,severity,status,estimatedLoss
CRM-2026-00001,2026-01-15,06,theft,MEDIUM,OPEN,500
CRM-2026-00002,2026-02-20,48,fraud,HIGH,INVESTIGATING,15000
CRM-2026-00003,2026-03-10,36,cyber,LOW,RESOLVED,200`;

    const blob = new Blob([template], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'plantilla-cortexcrim.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <aside
        onClick={(e) => e.stopPropagation()}
        className="ml-auto h-full w-full max-w-2xl bg-indigo-deep border-l border-violet-border flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-violet-border">
          <h2 className="text-lg font-semibold text-lavender-pale">Importar datos</h2>
          <button
            onClick={onClose}
            className="text-lavender-muted hover:text-lavender-pale transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Mensajes */}
          {error && (
            <div className="p-3 rounded-md bg-semantic-alert/10 border border-semantic-alert/50 text-semantic-alert text-sm flex items-start gap-2">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="p-3 rounded-md bg-semantic-positive/10 border border-semantic-positive/50 text-semantic-positive text-sm flex items-start gap-2">
              <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          {/* Subida de archivo */}
          <Card padding="md">
            <h3 className="text-card-title text-lavender-pale mb-3">Cargar archivo CSV</h3>
            <div className="space-y-3">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-violet-border rounded-lg cursor-pointer hover:border-accent-primary hover:bg-indigo-slate/50 transition-colors">
                <Upload className="h-8 w-8 text-lavender-muted mb-2" />
                <p className="text-sm text-lavender-muted">
                  {file ? file.name : 'Arrastra un archivo o haz clic para seleccionar'}
                </p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <button
                onClick={downloadTemplate}
                className="inline-flex items-center gap-2 text-sm text-accent-primary hover:text-accent-saturated transition-colors"
              >
                <FileText className="h-4 w-4" />
                Descargar plantilla CSV de ejemplo
              </button>
            </div>
          </Card>

          {/* Previsualización */}
          {preview && (
            <Card padding="md">
              <h3 className="text-card-title text-lavender-pale mb-3">
                Previsualización ({preview.valid.length} válidas, {preview.invalid.length} inválidas)
              </h3>
              <div className="max-h-64 overflow-y-auto space-y-2">
                {preview.valid.slice(0, 5).map((row, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-md bg-semantic-positive/5 border border-semantic-positive/20 text-xs"
                  >
                    <p className="font-mono text-lavender-pale">{row.caseCode}</p>
                    <p className="text-lavender-muted">
                      {row.regionId} · {row.categoryId} · {row.severity}
                    </p>
                  </div>
                ))}
                {preview.invalid.slice(0, 3).map((inv, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-md bg-semantic-alert/5 border border-semantic-alert/20 text-xs"
                  >
                    <p className="font-mono text-semantic-alert">Fila {inv.row}</p>
                    <p className="text-lavender-muted">{inv.errors.join(', ')}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={handleImport}
                disabled={loading || preview.valid.length === 0}
                className="w-full mt-3 px-4 py-2 rounded-md bg-accent-primary hover:bg-accent-saturated text-lavender-pale text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Importando...' : `Importar ${preview.valid.length} registros`}
              </button>
            </Card>
          )}

          {/* Generador sintético */}
          <Card padding="md">
            <h3 className="text-card-title text-lavender-pale mb-2">Datos sintéticos</h3>
            <p className="text-sm text-lavender-muted mb-3">
              Genera 1,000 incidentes ficticios distribuidos en todas las regiones y categorías para probar el dashboard.
            </p>
            <button
              onClick={handleGenerateSynthetic}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-violet-border text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Database className="h-4 w-4" />
              {loading ? 'Generando...' : 'Generar datos de prueba'}
            </button>
          </Card>
        </div>
      </aside>
    </div>
  );
}