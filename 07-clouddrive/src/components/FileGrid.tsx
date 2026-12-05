// src/components/FileGrid.tsx

import { useState } from 'react'
import { MoreVertical } from 'lucide-react'
import { FileIcon } from './FileIcon'
import { DropdownMenu } from './DropdownMenu'
import type { File, DriveItem } from '../data/mockData'

interface FileGridProps {
  files: File[]
  onSelectItem: (item: DriveItem) => void
  onCopyLink: () => void
}

export function FileGrid({ files, onSelectItem, onCopyLink }: FileGridProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {files.map((file) => (
        <div
          key={file.id}
          onClick={() => onSelectItem(file)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onSelectItem(file)
            }
          }}
          tabIndex={0}
          role="button"
          className="bg-bg-surface-subtle rounded-xl p-4 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-text-brand"
        >
          <div className="flex items-start justify-between mb-3">
            <FileIcon format={file.format} size={36} />
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setOpenMenuId(openMenuId === file.id ? null : file.id)
                }}
                className="p-1 text-text-secondary hover:text-text-brand hover:bg-white rounded transition-colors"
                aria-label="More options"
              >
                <MoreVertical size={16} />
              </button>
              {openMenuId === file.id && (
                <DropdownMenu
                  onClose={() => setOpenMenuId(null)}
                  onCopyLink={(e) => {
                    e?.stopPropagation()
                    onCopyLink()
                    setOpenMenuId(null)
                  }}
                  onDelete={(e) => {
                    e?.stopPropagation()
                    setOpenMenuId(null)
                  }}
                  onStar={(e) => {
                    e?.stopPropagation()
                    setOpenMenuId(null)
                  }}
                />
              )}
            </div>
          </div>

          <div className="text-sm font-medium text-text-primary mb-1 line-clamp-2">
            {file.name}
          </div>

          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>{file.lastModified}</span>
            <span>{file.size}</span>
          </div>
        </div>
      ))}
    </div>
  )
}