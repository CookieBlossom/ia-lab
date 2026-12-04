import { useState } from 'react'
import { FolderPlus } from 'lucide-react'
import { Modal } from './Modal'

interface NewFolderModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (name: string) => void
}

export function NewFolderModal({ isOpen, onClose, onCreate }: NewFolderModalProps) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onCreate(name.trim())
      setName('')
      onClose()
    }
  }

  const handleClose = () => {
    setName('')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Folder">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3 mb-5 p-3 bg-bg-surface-subtle rounded-xl">
          <div className="w-10 h-10 rounded-lg bg-text-brand/10 flex items-center justify-center shrink-0">
            <FolderPlus size={20} className="text-text-brand" />
          </div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Folder name"
            autoFocus
            className="flex-1 bg-transparent text-text-primary placeholder:text-text-secondary text-sm font-medium focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-surface-subtle rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className="px-4 py-2 text-sm font-semibold text-white bg-text-brand rounded-lg hover:bg-text-brand/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Create Folder
          </button>
        </div>
      </form>
    </Modal>
  )
}