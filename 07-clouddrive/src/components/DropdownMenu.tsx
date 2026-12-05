import { useRef, useEffect } from 'react'
import { Eye, Share2, Download, Star, Trash2, Link2 } from 'lucide-react'
interface DropdownMenuProps {
  onClose: () => void
  onCopyLink: (e?: React.MouseEvent) => void
  onDelete: (e?: React.MouseEvent) => void
  onStar: (e?: React.MouseEvent) => void
}

export function DropdownMenu({ onClose, onCopyLink, onDelete, onStar }: DropdownMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const menuItems = [
    { icon: Eye, label: 'Preview', action: 'preview' },
    { icon: Share2, label: 'Share', action: 'share' },
    { icon: Download, label: 'Download', action: 'download' },
    { icon: Link2, label: 'Copy link', action: 'copy', handler: onCopyLink },
    { icon: Star, label: 'Star', action: 'star', handler: onStar },
    { icon: Trash2, label: 'Move to Trash', action: 'trash', handler: onDelete, danger: true },
  ]

  return (
    <div
      ref={menuRef}
      className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-border-subtle py-1 z-50 animate-scale-in"
      role="menu"
    >
      {menuItems.map((item) => {
        const Icon = item.icon
        const handler = item.handler
        return (
          <button
            key={item.action}
            onClick={(e) => {
              e.stopPropagation()
              if (handler) handler(e)
              onClose()
            }}
            className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
              item.danger
                ? 'text-red-500 hover:bg-red-50'
                : 'text-text-primary hover:bg-bg-surface-subtle'
            }`}
            role="menuitem"
          >
            <Icon size={16} />
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}