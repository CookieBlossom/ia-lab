import { Folder as FolderIcon } from 'lucide-react'
import { AvatarStack } from './AvatarStack'
import type { User } from '../data/mockData'

interface FolderCardProps {
  name: string
  sharedWith: User[]
  lastModified: string
  variant?: 'primary' | 'default'
  isStarred?: boolean
  index?: number
}

export function FolderCard({
  name,
  sharedWith,
  lastModified,
  variant = 'default',
  isStarred = false,
  index = 0,
}: FolderCardProps) {
  const isPrimary = variant === 'primary'

  return (
    <div
      className="group relative cursor-pointer animate-fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Pestaña superior de la carpeta */}
      <div className="relative z-10 ml-5">
        <div
          className={`w-16 h-3 rounded-t-xl transition-all duration-200 ${
            isPrimary
              ? 'bg-bg-sidebar group-hover:bg-blue-600'
              : 'bg-bg-surface-subtle group-hover:bg-slate-200'
          }`}
        />
      </div>

      {/* Cuerpo de la carpeta */}
      <div
        className={`relative -mt-1 rounded-2xl p-5 transition-all duration-200 ${
          isPrimary
            ? 'bg-bg-sidebar text-white shadow-lg shadow-blue-500/20 group-hover:-translate-y-1 group-hover:shadow-[0_20px_40px_-10px_rgba(26,95,208,0.4)]'
            : 'bg-bg-surface-subtle text-text-primary group-hover:-translate-y-1 group-hover:shadow-[0_20px_40px_-10px_rgba(30,41,59,0.12)]'
        }`}
      >
        {/* Indicador de starred */}
        {isStarred && (
          <div className="absolute top-3 right-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill={isPrimary ? 'white' : '#F59E0B'}>
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
        )}

        {/* Icono de carpeta */}
        <div className="mb-4">
          <FolderIcon
            size={38}
            className={isPrimary ? 'text-white' : 'text-text-brand'}
            strokeWidth={1.5}
          />
        </div>

        {/* Label */}
        <div
          className={`text-[10px] font-semibold uppercase tracking-wider mb-2 ${
            isPrimary ? 'text-white/70' : 'text-text-secondary'
          }`}
        >
          Shared with
        </div>

        {/* Avatares */}
        <div className="mb-4">
          <AvatarStack users={sharedWith} />
        </div>

        {/* Tipo */}
        <div
          className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${
            isPrimary ? 'text-white/70' : 'text-text-secondary'
          }`}
        >
          Folder
        </div>

        {/* Nombre */}
        <div className="text-sm font-semibold leading-tight mb-1 line-clamp-1">
          {name}
        </div>

        {/* Última modificación */}
        <div className={`text-xs ${isPrimary ? 'text-white/70' : 'text-text-secondary'}`}>
          {lastModified}
        </div>
      </div>
    </div>
  )
}