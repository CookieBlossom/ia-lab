import { useState, useRef } from 'react'
import { Upload, File, X } from 'lucide-react'
import { Modal } from './Modal'

interface FileToUpload {
  id: string
  name: string
  size: number
  type: string
}

interface UploadModalProps {
  isOpen: boolean
  onClose: () => void
  onUpload: (files: FileToUpload[]) => void
}

export function UploadModal({ isOpen, onClose, onUpload }: UploadModalProps) {
  const [files, setFiles] = useState<FileToUpload[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return
    const newFiles: FileToUpload[] = Array.from(fileList).map((file) => ({
      id: Math.random().toString(36).slice(2),
      name: file.name,
      size: file.size,
      type: file.type,
    }))
    setFiles((prev) => [...prev, ...newFiles])
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const handleUpload = () => {
    if (files.length > 0) {
      onUpload(files)
      setFiles([])
      onClose()
    }
  }

  const handleClose = () => {
    setFiles([])
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Upload Files">
      <div>
        {/* Dropzone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-text-brand bg-text-brand/5'
              : 'border-border-subtle hover:border-text-brand/50 hover:bg-bg-surface-subtle/50'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-text-brand/10 flex items-center justify-center mx-auto mb-3">
            <Upload size={22} className="text-text-brand" />
          </div>
          <div className="text-sm font-semibold text-text-primary mb-1">
            {isDragging ? 'Drop files here' : 'Drag & drop files here'}
          </div>
          <div className="text-xs text-text-secondary">
            or <span className="text-text-brand font-medium">browse from computer</span>
          </div>
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {/* Lista de archivos seleccionados */}
        {files.length > 0 && (
          <div className="mt-4 max-h-48 overflow-y-auto">
            <div className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">
              Files to upload ({files.length})
            </div>
            <div className="space-y-1.5">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-2 p-2 bg-bg-surface-subtle rounded-lg"
                >
                  <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center shrink-0">
                    <File size={16} className="text-text-brand" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-text-primary truncate">
                      {file.name}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {formatSize(file.size)}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-1 text-text-secondary hover:text-text-primary hover:bg-white rounded transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Acciones */}
        <div className="flex items-center justify-end gap-2 mt-5">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-surface-subtle rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpload}
            disabled={files.length === 0}
            className="px-4 py-2 text-sm font-semibold text-white bg-text-brand rounded-lg hover:bg-text-brand/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Upload {files.length > 0 && `(${files.length})`}
          </button>
        </div>
      </div>
    </Modal>
  )
}