import { FileIcon } from './FileIcon'

interface RecentFileCardProps {
  name: string
  format: 'doc' | 'sheet' | 'pdf' | 'image'
  lastModified: string
  ownerAvatar: string
  ownerColor: string
  index?: number
}

export function RecentFileCard({
  name,
  format,
  lastModified,
  ownerAvatar,
  ownerColor,
  index = 0,
}: RecentFileCardProps) {
  return (
    <div
      className="group relative bg-bg-surface-subtle rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(30,41,59,0.12)] animate-fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Avatar del owner */}
      <div
        className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold ring-2 ring-white shadow-sm transition-transform group-hover:scale-110"
        style={{ backgroundColor: ownerColor }}
      >
        {ownerAvatar}
      </div>

      {/* Icono de archivo */}
      <div className="mb-4 mt-2">
        <FileIcon format={format} size={40} />
      </div>

      {/* Label */}
      <div className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary mb-1">
        Last modified
      </div>

      <div className="text-xs text-text-secondary mb-3">{lastModified}</div>

      {/* Nombre */}
      <div className="text-sm font-semibold text-text-primary leading-tight line-clamp-2">
        {name}
      </div>
    </div>
  )
}