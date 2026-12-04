import { Button } from '@/app/components/ui/Button';

type BulkActionsBarProps = {
  count: number;
  onDelete: () => void;
  onClear: () => void;
};

export function BulkActionsBar({ count, onDelete, onClear }: BulkActionsBarProps) {
  if (count === 0) return null;

  return (
    <div className="bulk-bar">
      <span>
        <strong>{count}</strong> selected
      </span>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="ghost" onClick={onClear} style={{ padding: '6px 14px', fontSize: 13 }}>
          Clear selection
        </Button>
        <Button variant="danger" onClick={onDelete} style={{ padding: '6px 14px', fontSize: 13 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
          </svg>
          Delete selected
        </Button>
      </div>
    </div>
  );
}