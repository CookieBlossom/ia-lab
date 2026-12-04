import { useState } from 'react';
import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { ComingSoonPage } from '@/app/components/shared/ComingSoonPage';

type DashboardLayoutProps = {
  children: ReactNode;
};

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('all-students');

  const renderView = () => {
    if (activeView === 'all-students') return children;
    return <ComingSoonPage viewName={activeView} />;
  };

  return (
    <div className="app">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeView={activeView}
        onViewChange={setActiveView}
      />
      <div className="main-col">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="main">{renderView()}</main>
      </div>
    </div>
  );
}