// src/components/DropdownMenu.tsx

import { useState, useRef, useEffect } from 'react'
import { Eye, Share2, Download, Star, Trash2 } from 'lucide-react'

interface DropdownMenuProps {
  isOpen: boolean
  onClose: () => void
  onAction: (action: string) => void
}

export function DropdownMenu({ isOpen, onClose, onAction }: DropdownMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const menuItems = [
    { icon: Eye, label: 'Preview', action: 'preview' },
    { icon: Share2, label: 'Share', action: 'share' },
    { icon: Download, label: 'Download', action: 'download' },
    { icon: Star, label: 'Star', action: 'star' },
    { icon: Trash2, label: 'Move to Trash', action: 'trash' },
  ]

  return (
    <div
      ref={menuRef}
      className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-border-subtle py-1 z-50"
    >
      {menuItems.map((item) => {
        const Icon = item.icon
        return (
          <button
            key={item.action}
            onClick={() => {
              onAction(item.action)
              onClose()
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-text-primary hover:bg-bg-surface-subtle transition-colors"
          >
            <Icon size={16} className="text-text-secondary" />
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}