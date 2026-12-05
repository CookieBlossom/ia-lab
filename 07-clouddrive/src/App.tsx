// src/App.tsx

import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { FolderPlus, Info } from 'lucide-react'
import { Topbar } from './components/Topbar'
import { Sidebar } from './components/Sidebar'
import { QuickAccess } from './components/QuickAccess'
import { AllFiles } from './components/AllFiles'
import { Toast } from './components/Toast'
import { NewFolderModal } from './components/NewFolderModal'
import { UploadModal } from './components/UploadModal'
import { DetailDrawer } from './components/DetailDrawer'
import {
  mockFolders,
  mockFiles,
  mockComputers,
  mockBackups,
  mockTrash,
  mockUsers,
  type Folder,
  type File as DriveFile,
  type DriveItem,
} from './data/mockData'

const sectionTitles: Record<string, string> = {
  'my-drive': 'My Drive',
  computers: 'Computers',
  shared: 'Shared With Me',
  recents: 'Recents',
  starred: 'Starred',
  backups: 'Backups',
  trash: 'Trash',
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSection, setActiveSection] = useState('my-drive')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const [folders, setFolders] = useState<Folder[]>(mockFolders)
  const [files, setFiles] = useState<DriveFile[]>(mockFiles)

  const [showNewFolderModal, setShowNewFolderModal] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)

  const [selectedItem, setSelectedItem] = useState<DriveItem | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  const searchInputRef = useRef<HTMLInputElement>(null)

  const currentTitle = sectionTitles[activeSection] || 'My Drive'

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        if (isDrawerOpen) setIsDrawerOpen(false)
        else if (isMobileSidebarOpen) setIsMobileSidebarOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isDrawerOpen, isMobileSidebarOpen])

  const filteredFolders = useMemo(() => {
    const query = searchQuery.toLowerCase()
    let result = folders

    if (activeSection === 'starred') result = result.filter((f) => f.isStarred)
    else if (activeSection === 'shared') result = result.filter((f) => f.sharedWith.length > 0)
    else if (activeSection !== 'my-drive') result = []

    if (query) result = result.filter((f) => f.name.toLowerCase().includes(query))
    return result
  }, [searchQuery, activeSection, folders])

  const filteredFiles = useMemo(() => {
    const query = searchQuery.toLowerCase()
    let result: DriveFile[] = []

    if (activeSection === 'my-drive') result = files
    else if (activeSection === 'shared') result = files.filter((f) => f.owner.id !== mockUsers[0].id)
    else if (activeSection === 'recents') result = [...files].sort((a, b) => b.modifiedAt - a.modifiedAt)
    else if (activeSection === 'starred') result = files.filter((f) => f.isStarred)
    else if (activeSection === 'computers') result = mockComputers
    else if (activeSection === 'backups') result = mockBackups
    else if (activeSection === 'trash') result = mockTrash

    if (query) result = result.filter((f) => f.name.toLowerCase().includes(query))
    return result
  }, [searchQuery, activeSection, files])

  const recentFile = filteredFiles.length > 0 ? filteredFiles[0] : null

  const showToastMessage = useCallback((message: string) => {
    setToastMessage(message)
    setShowToast(true)
  }, [])

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('https://clouddrive.app/shared/abc123')
    } catch {
      // fallback silencioso
    }
    showToastMessage('Link copied to clipboard')
  }, [showToastMessage])

  const handleCreateFolder = (name: string) => {
    const newFolder: Folder = {
      id: `f-${Date.now()}`,
      name,
      type: 'folder',
      sharedWith: [mockUsers[0]],
      lastModified: 'Just now',
      modifiedAt: Date.now(),
    }
    setFolders((prev) => [newFolder, ...prev])
    showToastMessage(`Folder "${name}" created`)
  }

  const handleUpload = (uploadedFiles: Array<{ id: string; name: string; size: number }>) => {
    const formatFromName = (name: string): 'doc' | 'sheet' | 'pdf' | 'image' => {
      const ext = name.split('.').pop()?.toLowerCase() || ''
      if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext)) return 'image'
      if (ext === 'pdf') return 'pdf'
      if (['xls', 'xlsx', 'csv'].includes(ext)) return 'sheet'
      return 'doc'
    }

    const formatSize = (bytes: number) => {
      if (bytes < 1024) return `${bytes} B`
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    }

    const newFiles: DriveFile[] = uploadedFiles.map((f) => ({
      id: f.id,
      name: f.name,
      type: 'file' as const,
      format: formatFromName(f.name),
      owner: mockUsers[0],
      lastModified: 'Just now',
      modifiedAt: Date.now(),
      size: formatSize(f.size),
      sizeBytes: f.size,
    }))

    setFiles((prev) => [...newFiles, ...prev])
    showToastMessage(`${uploadedFiles.length} file(s) uploaded`)
  }

  const toggleDrawer = () => {
    if (!selectedItem) {
      const firstItem = filteredFiles[0] || filteredFolders[0]
      if (firstItem) setSelectedItem(firstItem)
    }
    setIsDrawerOpen((prev) => !prev)
  }

  const handleSelectItem = (item: DriveItem) => {
    setSelectedItem(item)
    if (!isDrawerOpen) setIsDrawerOpen(true)
  }

  const handleSectionChange = (section: string) => {
    setActiveSection(section)
    setIsMobileSidebarOpen(false)
  }

  const showQuickAccess = activeSection === 'my-drive' || searchQuery

  return (
    <div className="w-full h-full bg-bg-app flex flex-col">
      <Topbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchInputRef={searchInputRef}
        onMenuClick={() => setIsMobileSidebarOpen(true)}
        onNotificationClick={() => showToastMessage('No new notifications')}
        onHelpClick={() => showToastMessage('Help center coming soon')}
        onSettingsClick={() => showToastMessage('Settings coming soon')}
        onProfileClick={() => showToastMessage('Profile coming soon')}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden animate-fade-in"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        <div
          className={`
            fixed lg:relative inset-y-0 left-0 z-40 lg:z-auto
            transition-transform duration-300 ease-out
            ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          <Sidebar
            activeSection={activeSection}
            onSectionChange={handleSectionChange}
            onUploadClick={() => {
              setShowUploadModal(true)
              setIsMobileSidebarOpen(false)
            }}
            onUpgradeClick={() => showToastMessage('Upgrade plans coming soon')}
          />
        </div>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-text-brand">{currentTitle}</h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowNewFolderModal(true)}
                  className="w-9 h-9 bg-text-brand hover:bg-text-brand/90 text-white rounded-lg flex items-center justify-center transition-all hover:scale-105"
                  aria-label="New folder"
                  title="New folder"
                >
                  <FolderPlus size={18} />
                </button>
                <button
                  onClick={toggleDrawer}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                    isDrawerOpen
                      ? 'bg-text-brand text-white'
                      : 'bg-bg-surface-subtle text-text-secondary hover:text-text-brand'
                  }`}
                  aria-label="Toggle details panel"
                  title="Details"
                >
                  <Info size={18} />
                </button>
              </div>
            </div>

            {showQuickAccess && (
              <QuickAccess
                folders={filteredFolders}
                recentFile={recentFile}
                searchQuery={searchQuery}
                onSelectFolder={(folder) => handleSelectItem(folder)}
                onSelectFile={(file) => handleSelectItem(file)}
              />
            )}

            <AllFiles
              files={filteredFiles}
              searchQuery={searchQuery}
              onCopyLink={handleCopyLink}
              onSelectItem={handleSelectItem}
              selectedItemId={selectedItem?.type === 'file' ? selectedItem.id : null}
              onDelete={(id) => {
                setFiles((prev) => prev.filter((f) => f.id !== id))
                showToastMessage('Moved to Trash')
              }}
              onStar={(id) => {
                setFiles((prev) =>
                  prev.map((f) => (f.id === id ? { ...f, isStarred: !f.isStarred } : f))
                )
                showToastMessage('Star updated')
              }}
            />
          </div>
        </main>

        <DetailDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          item={selectedItem}
          onCopyLink={handleCopyLink}
          onAction={(action: string) => showToastMessage(`Action: ${action}`)}
        />
      </div>

      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />

      <NewFolderModal
        isOpen={showNewFolderModal}
        onClose={() => setShowNewFolderModal(false)}
        onCreate={handleCreateFolder}
      />

      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUpload}
      />
    </div>
  )
}

export default App