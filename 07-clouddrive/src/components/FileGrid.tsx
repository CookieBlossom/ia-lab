import { FileIcon } from './FileIcon'
import { AvatarStack } from './AvatarStack'
import type { File } from '../data/mockData'

interface FileGridProps {
  files: File[]
}

export function FileGrid({ files }: FileGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {files.map((file) => (
        <div
          key={file.id}
          className="bg-bg-surface-subtle rounded-xl p-4 cursor-pointer hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between mb-3">
            <FileIcon format={file.format} size={36} />
            <AvatarStack users={[file.owner]} size="sm" />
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