import { useState, useMemo } from 'react'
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

  // Estado del DetailDrawer
  const [selectedItem, setSelectedItem] = useState<DriveItem | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const currentTitle = sectionTitles[activeSection] || 'My Drive'

  const filteredFolders = useMemo(() => {
    const query = searchQuery.toLowerCase()
    let result = folders

    if (activeSection === 'starred') {
      result = result.filter((f) => f.isStarred)
    } else if (activeSection === 'shared') {
      result = result.filter((f) => f.sharedWith.length > 0)
    } else if (activeSection !== 'my-drive') {
      result = []
    }

    if (query) {
      result = result.filter((f) => f.name.toLowerCase().includes(query))
    }

    return result
  }, [searchQuery, activeSection, folders])

  const filteredFiles = useMemo(() => {
    const query = searchQuery.toLowerCase()
    let result = files

    if (activeSection === 'starred') {
      result = result.filter((f) => f.isStarred)
    } else if (activeSection === 'recents') {
      result = [...result].sort((a, b) =>
        a.lastModified.localeCompare(b.lastModified)
      )
    } else if (activeSection !== 'my-drive') {
      result = []
    }

    if (query) {
      result = result.filter((f) => f.name.toLowerCase().includes(query))
    }

    return result
  }, [searchQuery, activeSection, files])

  const recentFile = filteredFiles.length > 0 ? filteredFiles[0] : null

  const showToastMessage = (message: string) => {
    setToastMessage(message)
    setShowToast(true)
  }

  const handleCopyLink = () => {
    showToastMessage('Link copied to clipboard')
  }

  const handleCreateFolder = (name: string) => {
    const newFolder: Folder = {
      id: `f-${Date.now()}`,
      name,
      type: 'folder',
      sharedWith: [mockUsers[0]],
      lastModified: 'Just now',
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
      size: formatSize(f.size),
    }))

    setFiles((prev) => [...newFiles, ...prev])
    showToastMessage(`${uploadedFiles.length} file(s) uploaded`)
  }

  // Abrir/cerrar drawer
  const toggleDrawer = () => {
    if (!selectedItem) {
      // Si no hay selección, abrir con el primer archivo disponible
      const firstItem = filteredFiles[0] || filteredFolders[0]
      if (firstItem) {
        setSelectedItem(firstItem)
      }
    }
    setIsDrawerOpen((prev) => !prev)
  }

  // Seleccionar item desde la tabla
  const handleSelectItem = (item: DriveItem) => {
    setSelectedItem(item)
    if (!isDrawerOpen) {
      setIsDrawerOpen(true)
    }
  }

  const showQuickAccess = activeSection === 'my-drive' || searchQuery

  return (
    <div className="w-full h-full bg-bg-app">
      <div className="flex h-full">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          onUploadClick={() => setShowUploadModal(true)}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Topbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto">
              {/* Cabecera de vista */}
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-text-brand">
                  {currentTitle}
                </h1>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowNewFolderModal(true)}
                    className="w-9 h-9 bg-text-brand hover:bg-text-brand/90 text-white rounded-lg flex items-center justify-center transition-all hover:scale-105"
                    aria-label="Nueva carpeta"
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
                    aria-label="Panel de detalles"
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
                />
              )}

              <AllFiles
                files={filteredFiles}
                searchQuery={searchQuery}
                onCopyLink={handleCopyLink}
                onSelectItem={handleSelectItem}
                selectedItemId={selectedItem?.type === 'file' ? selectedItem.id : null}
              />
            </div>
          </main>
        </div>

        {/* DetailDrawer */}
        <DetailDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          item={selectedItem}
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