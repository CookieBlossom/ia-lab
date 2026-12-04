import { PageHeader } from './PageHeader';

type ComingSoonPageProps = {
  viewName: string;
};

export function ComingSoonPage({ viewName }: ComingSoonPageProps) {
  const formatName = (name: string) =>
    name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <>
      <PageHeader
        title={formatName(viewName)}
        breadcrumb={[{ label: 'Home', href: '#' }, { label: formatName(viewName), current: true }]}
      />
      <div className="card">
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <h3>Coming Soon</h3>
          <p>This section is under development and will be available soon.</p>
        </div>
      </div>
    </>
  );
}