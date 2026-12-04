interface EmptyStateProps {
  title: string
  description?: string
  icon?: 'search' | 'folder' | 'files'
}
export function EmptyState({
  title,
  description,
  icon = 'search',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in">
      {/* Ilustración SVG */}
      <div className="relative mb-5">
        <div className="w-24 h-24 rounded-full bg-bg-surface-subtle flex items-center justify-center">
          {icon === 'search' && (
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="20" cy="20" r="12" stroke="#94A3B8" strokeWidth="2.5" />
              <path d="M29 29L38 38" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M15 18H25" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
              <path d="M15 22H22" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          {icon === 'folder' && (
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M6 14C6 12.3431 7.34315 11 9 11H19L23 15H39C40.6569 15 42 16.3431 42 18V36C42 37.6569 40.6569 39 39 39H9C7.34315 39 6 37.6569 6 36V14Z"
                stroke="#94A3B8"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M18 26H30" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          {icon === 'files' && (
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M12 6C12 4.89543 12.8954 4 14 4H28L38 14V42C38 43.1046 37.1046 44 36 44H14C12.8954 44 12 43.1046 12 42V6Z"
                stroke="#94A3B8"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M28 4V12C28 13.1046 28.8954 14 30 14H38" stroke="#94A3B8" strokeWidth="2.5" />
              <path d="M18 24H32" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
              <path d="M18 30H28" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </div>
        {/* Punto decorativo */}
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-text-brand/20" />
        <div className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-file-sheet/30" />
      </div>

      <h3 className="text-base font-semibold text-text-primary mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-text-secondary max-w-xs">{description}</p>
      )}
    </div>
  )
}