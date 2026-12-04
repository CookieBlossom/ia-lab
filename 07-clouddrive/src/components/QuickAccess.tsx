import { FolderCard } from './FolderCard'
import { RecentFileCard } from './RecentFileCard'
import { EmptyState } from './EmptyState'
import type { Folder, File } from '../data/mockData'
interface QuickAccessProps {
  folders: Folder[]
  recentFile: File | null
  searchQuery: string
}

export function QuickAccess({ folders, recentFile, searchQuery }: QuickAccessProps) {
  if (folders.length === 0 && !recentFile) {
    if (searchQuery) {
      return (
        <section className="mb-8">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#334155] mb-4">
            Quick Access
          </h2>
          <EmptyState
            title="No quick access items"
            description="Try a different search term"
            icon="search"
          />
        </section>
      )
    }
    return null
  }

  const featuredFolder = folders[0]
  const otherFolders = folders.slice(1)

  return (
    <section className="mb-8">
      <h2 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#334155] mb-4">
        Quick Access
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {featuredFolder && (
          <FolderCard
            name={featuredFolder.name}
            sharedWith={featuredFolder.sharedWith}
            lastModified={featuredFolder.lastModified}
            variant="primary"
            isStarred={featuredFolder.isStarred}
            index={0}
          />
        )}

        {otherFolders.map((folder, i) => (
          <FolderCard
            key={folder.id}
            name={folder.name}
            sharedWith={folder.sharedWith}
            lastModified={folder.lastModified}
            isStarred={folder.isStarred}
            index={i + 1}
          />
        ))}

        {recentFile && (
          <RecentFileCard
            name={recentFile.name}
            format={recentFile.format}
            lastModified={recentFile.lastModified}
            ownerAvatar={recentFile.owner.avatar}
            ownerColor={recentFile.owner.color}
            index={folders.length}
          />
        )}
      </div>
    </section>
  )
}