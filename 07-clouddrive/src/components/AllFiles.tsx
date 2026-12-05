import { useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import { FileTable } from './FileTable'
import { FileGrid } from './FileGrid'
import { EmptyState } from './EmptyState'
import type { File, DriveItem } from '../data/mockData'
interface AllFilesProps {
  files: File[]
  searchQuery: string
  onCopyLink: () => void
  onSelectItem: (item: DriveItem) => void
  selectedItemId: string | null
  onDelete: (id: string) => void
  onStar: (id: string) => void
}

export function AllFiles({
  files,
  searchQuery,
  onCopyLink,
  onSelectItem,
  selectedItemId,
  onDelete,
  onStar,
}: AllFilesProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#334155]">
          All Files{' '}
          {searchQuery && (
            <span className="text-text-secondary font-medium">({files.length})</span>
          )}
        </h2>

        <div className="flex items-center gap-1 bg-bg-surface-subtle rounded-lg p-1">
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded transition-all ${
              viewMode === 'list'
                ? 'bg-white text-text-brand shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
            aria-label="List view"
          >
            <List size={16} />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded transition-all ${
              viewMode === 'grid'
                ? 'bg-white text-text-brand shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
            aria-label="Grid view"
          >
            <LayoutGrid size={16} />
          </button>
        </div>
      </div>

      {files.length === 0 ? (
        <div className="bg-bg-surface-subtle/30 rounded-2xl border border-border-subtle">
          <EmptyState
            title={searchQuery ? 'No results found' : 'No files yet'}
            description={
              searchQuery
                ? "Try adjusting your search to find what you're looking for"
                : 'Upload files to see them here'
            }
            icon={searchQuery ? 'search' : 'files'}
          />
        </div>
      ) : viewMode === 'list' ? (
        <FileTable
          files={files}
          onCopyLink={onCopyLink}
          onSelectItem={onSelectItem}
          selectedItemId={selectedItemId}
          onDelete={onDelete}
          onStar={onStar}
        />
      ) : (
        <FileGrid
          files={files}
          onSelectItem={onSelectItem}
          onCopyLink={onCopyLink}
        />
      )}
    </section>
  )
}