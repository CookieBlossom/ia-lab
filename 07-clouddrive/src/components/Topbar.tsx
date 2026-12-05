import type { RefObject } from 'react'
import { Search, Bell, HelpCircle, Settings, Menu } from 'lucide-react'
interface TopbarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  searchInputRef: RefObject<HTMLInputElement | null>
  onMenuClick: () => void
  onNotificationClick: () => void
  onHelpClick: () => void
  onSettingsClick: () => void
  onProfileClick: () => void
}

export function Topbar({
  searchQuery,
  onSearchChange,
  searchInputRef,
  onMenuClick,
  onNotificationClick,
  onHelpClick,
  onSettingsClick,
  onProfileClick,
}: TopbarProps) {
  return (
    <header className="h-[72px] bg-bg-app border-b border-border-subtle flex items-center px-4 sm:px-6 gap-3 shrink-0">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 text-text-primary hover:text-text-brand hover:bg-bg-surface-subtle rounded-lg transition-colors"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <div className="flex items-center gap-2.5 shrink-0">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1A5FD0" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect width="34" height="34" rx="9" fill="url(#logoGrad)" />
          <path
            d="M10 13L17 9L24 13V21L17 25L10 21V13Z"
            stroke="white"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="none"
          />
          <path d="M10 13L17 17L24 13" stroke="white" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
          <path d="M17 17V25" stroke="white" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
        </svg>
        <span className="text-text-brand font-bold text-xl hidden sm:block tracking-tight">
          CloudDrive
        </span>
      </div>

      <div className="flex-1 max-w-2xl mx-2 sm:mx-4">
        <div className="relative group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-text-brand transition-colors"
            size={18}
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Drive..."
            className="w-full h-11 pl-11 pr-16 bg-bg-surface-subtle rounded-full text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-text-brand/20 focus:bg-white transition-all"
            aria-label="Search files and folders"
          />
          <kbd className="absolute right-4 top-1/2 -translate-y-1/2 px-2 py-1 text-[11px] font-medium text-text-secondary bg-white rounded border border-border-subtle hidden md:block shadow-sm pointer-events-none">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={onNotificationClick}
          className="p-2 text-text-secondary hover:text-text-brand hover:bg-bg-surface-subtle rounded-lg transition-all relative"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <button
          onClick={onHelpClick}
          className="p-2 text-text-secondary hover:text-text-brand hover:bg-bg-surface-subtle rounded-lg transition-all hidden sm:block"
          aria-label="Help"
        >
          <HelpCircle size={20} />
        </button>

        <button
          onClick={onSettingsClick}
          className="p-2 text-text-secondary hover:text-text-brand hover:bg-bg-surface-subtle rounded-lg transition-all hidden sm:block"
          aria-label="Settings"
        >
          <Settings size={20} />
        </button>

        <div className="w-px h-6 bg-border-subtle mx-1 hidden md:block" />

        <button
          onClick={onProfileClick}
          className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full hover:bg-bg-surface-subtle transition-all"
          aria-label="User profile"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
            J
          </div>
          <span className="text-text-primary font-medium text-sm hidden md:block">Jessica</span>
        </button>
      </div>
    </header>
  )
}