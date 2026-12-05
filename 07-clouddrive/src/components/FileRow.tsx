import { useState } from 'react'
import { Link2, MoreVertical } from 'lucide-react'
import { FileIcon } from './FileIcon'
import { AvatarStack } from './AvatarStack'
import { DropdownMenu } from './DropdownMenu'
import type { File } from '../data/mockData'
interface FileRowProps {
  file: File
  isChecked: boolean
  isSelected: boolean
  onCheck: () => void
  onSelect: () => void
  onCopyLink: () => void
  onDelete: () => void
  onStar: () => void
}

export function FileRow({
  file,
  isChecked,
  isSelected,
  onCheck,
  onSelect,
  onCopyLink,
  onDelete,
  onStar,
}: FileRowProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <tr
      className={`group border-b border-border-subtle/60 transition-all duration-150 cursor-pointer ${
        isSelected
          ? 'bg-bg-row-selected'
          : isChecked
          ? 'bg-bg-row-selected/60'
          : 'hover:bg-bg-surface-subtle/40'
      }`}
      onClick={onSelect}
    >
      <td className="w-12 px-4 py-3">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => {
            e.stopPropagation()
            onCheck()
          }}
          onClick={(e) => e.stopPropagation()}
          className="w-4 h-4 rounded border-2 border-border-subtle text-text-brand focus:ring-text-brand/20 focus:ring-offset-0 cursor-pointer transition-colors"
          aria-label={`Select ${file.name}`}
        />
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="transition-transform group-hover:scale-105">
            <FileIcon format={file.format} size={28} />
          </div>
          <span className="text-sm font-medium text-text-primary truncate max-w-xs">
            {file.name}
          </span>
        </div>
      </td>

      <td className="px-4 py-3">
        <AvatarStack users={[file.owner]} size="sm" />
      </td>

      <td className="px-4 py-3">
        <span className="text-sm text-text-secondary">{file.lastModified}</span>
      </td>

      <td className="px-4 py-3">
        <span className="text-sm text-text-secondary">{file.size}</span>
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onCopyLink()
            }}
            className="p-1.5 text-text-secondary hover:text-text-brand hover:bg-white rounded-md transition-colors"
            title="Copy link"
            aria-label="Copy link"
          >
            <Link2 size={16} />
          </button>

          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsMenuOpen(!isMenuOpen)
              }}
              className="p-1.5 text-text-secondary hover:text-text-brand hover:bg-white rounded-md transition-colors"
              aria-label="More options"
            >
              <MoreVertical size={16} />
            </button>

            {isMenuOpen && (
              <DropdownMenu
                onClose={() => setIsMenuOpen(false)}
                onCopyLink={(e: { stopPropagation: () => void }) => {
                  e?.stopPropagation()
                  onCopyLink()
                  setIsMenuOpen(false)
                }}
                onDelete={(e: { stopPropagation: () => void }) => {
                  e?.stopPropagation()
                  onDelete()
                  setIsMenuOpen(false)
                }}
                onStar={(e: { stopPropagation: () => void }) => {
                  e?.stopPropagation()
                  onStar()
                  setIsMenuOpen(false)
                }}
              />
            )}
          </div>
        </div>
      </td>
    </tr>
  )
}