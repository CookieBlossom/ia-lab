import { useState, useEffect } from 'react'
import {
  HardDrive,
  Monitor,
  Users,
  Clock,
  Star,
  Cloud,
  Trash2,
  Upload,
} from 'lucide-react'

interface NavItem {
  id: string
  label: string
  icon: React.ElementType
  separator?: boolean
}

const navItems: NavItem[] = [
  { id: 'my-drive', label: 'My Drive', icon: HardDrive },
  { id: 'computers', label: 'Computers', icon: Monitor },
  { id: 'shared', label: 'Shared With Me', icon: Users },
  { id: 'recents', label: 'Recents', icon: Clock },
  { id: 'starred', label: 'Starred', icon: Star },
  { id: 'backups', label: 'Backups', icon: Cloud },
  { id: 'trash', label: 'Trash', icon: Trash2, separator: true },
]

interface StorageMeterProps {
  label: string
  used: number
  total: number
}

function StorageMeter({ label, used, total }: StorageMeterProps) {
  const [width, setWidth] = useState(0)
  const percentage = (used / total) * 100

  useEffect(() => {
    const timer = setTimeout(() => setWidth(percentage), 100)
    return () => clearTimeout(timer)
  }, [percentage])

  const formatGB = (gb: number) => {
    return gb >= 1 ? `${gb.toFixed(2)} GB` : `${(gb * 1024).toFixed(0)} MB`
  }

  return (
    <div className="mb-4">
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-white/80 text-xs font-medium">{label}</span>
        <span className="text-white/60 text-[11px]">
          {formatGB(used)} of {formatGB(total)}
        </span>
      </div>
      <div className="h-1.5 bg-white/25 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-600 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
  onUploadClick: () => void
}

export function Sidebar({ activeSection, onSectionChange, onUploadClick }: SidebarProps) {
  return (
    <aside className="w-64 bg-bg-sidebar rounded-tr-sidebar flex flex-col p-6 text-white shrink-0">
      <button
        onClick={onUploadClick}
        className="w-full h-11 bg-white text-text-brand rounded-full font-semibold text-sm flex items-center justify-center gap-2 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all mb-8"
      >
        <Upload size={16} />
        Upload New Files
      </button>
      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          const hasSeparator = item.separator

          return (
            <div key={item.id} className={hasSeparator ? 'mt-auto' : ''}>
              {hasSeparator && <div className="h-px bg-white/20 my-3" />}
              <button
                onClick={() => onSectionChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-text-brand shadow-md shadow-black/10'
                    : 'text-white/85 hover:bg-white/10 hover:text-white hover:translate-x-0.5'
                }`}
              >
                <Icon size={18} strokeWidth={isActive ? 2.25 : 1.75} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-text-brand" />
                )}
              </button>
            </div>
          )
        })}
      </nav>
      <div className="mt-6 pt-6 border-t border-white/20">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-white/60 mb-4">
          Storage Details
        </div>
        <StorageMeter label="Storage" used={60.7} total={1000} />
        <StorageMeter label="Photos" used={10.7} total={1000} />
        <button className="text-white text-xs font-medium hover:underline mt-2 flex items-center gap-1">
          Upgrade Storage ↗
        </button>
      </div>
    </aside>
  )
}