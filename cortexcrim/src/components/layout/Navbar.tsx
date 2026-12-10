'use client';

import { LayoutDashboard, ListOrdered, Upload, Database, Search } from 'lucide-react';
import type { Range } from '@/hooks/useAnalytics';

type TabId = 'dashboard' | 'records';

interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  onOpenImport: () => void;
  onRegenerateSeed: () => void;
  onSearch: (query: string) => void;
}

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'records', label: 'Registros', icon: ListOrdered },
];

export function Navbar({
  activeTab,
  onTabChange,
  onOpenImport,
  onRegenerateSeed,
  onSearch,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-violet-border bg-obsidian/80 backdrop-blur">
      <div className="mx-auto max-w-[1600px] px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-8 rounded-md bg-gradient-to-br from-accent-primary to-accent-saturated flex items-center justify-center">
            <span className="text-lavender-pale font-bold text-sm">C</span>
          </div>
          <div className="leading-tight">
            <p className="text-lavender-pale font-semibold tracking-tight">CortexCrim</p>
            <p className="text-lavender-muted text-[11px] uppercase tracking-widest">
              Forensic Analytics
            </p>
          </div>
        </div>

        {/* Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-indigo-deep border border-violet-border rounded-lg p-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={
                  'flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-colors ' +
                  (active
                    ? 'bg-accent-primary text-lavender-pale'
                    : 'text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate')
                }
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-md border border-violet-border bg-indigo-slate/50">
            <Search className="h-4 w-4 text-lavender-muted" />
            <input
              type="text"
              placeholder="Buscar región o delito..."
              onChange={(e) => onSearch(e.target.value)}
              className="bg-transparent outline-none text-sm text-lavender-pale placeholder:text-lavender-muted w-40"
            />
          </div>
          <button
            onClick={onOpenImport}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent-primary hover:bg-accent-saturated text-lavender-pale text-sm font-medium transition-colors"
          >
            <Upload className="h-4 w-4" />
            <span className="hidden sm:inline">Importar</span>
          </button>
          <button
            onClick={onRegenerateSeed}
            className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-violet-border text-lavender-muted hover:text-lavender-pale hover:bg-indigo-slate text-sm transition-colors"
            title="Regenerar datos sintéticos"
          >
            <Database className="h-4 w-4" />
            <span>Datos de prueba</span>
          </button>
        </div>
      </div>
    </header>
  );
}