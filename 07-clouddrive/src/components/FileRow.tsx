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
}

export function FileRow({
  file,
  isChecked,
  isSelected,
  onCheck,
  onSelect,
  onCopyLink,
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
      {/* Checkbox */}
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
        />
      </td>

      {/* Nombre con icono */}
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

      {/* Owners */}
      <td className="px-4 py-3">
        <AvatarStack users={[file.owner]} size="sm" />
      </td>

      {/* Last Modified */}
      <td className="px-4 py-3">
        <span className="text-sm text-text-secondary">{file.lastModified}</span>
      </td>

      {/* File Size */}
      <td className="px-4 py-3">
        <span className="text-sm text-text-secondary">{file.size}</span>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onCopyLink()
            }}
            className="p-1.5 text-text-secondary hover:text-text-brand hover:bg-white rounded-md transition-colors"
            title="Copy link"
            aria-label="Copiar enlace"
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
              aria-label="Más opciones"
            >
              <MoreVertical size={16} />
            </button>

            <DropdownMenu
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
              onAction={(action) => console.log('Action:', action, 'File:', file.id)}
            />
          </div>
        </div>
      </td>
    </tr>
  )
}