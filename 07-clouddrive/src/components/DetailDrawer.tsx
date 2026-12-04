// src/components/DetailDrawer.tsx

import { X, Download, Share2, Star, Trash2, Link2, Clock, HardDrive, User, Users } from 'lucide-react'
import { FileIcon } from './FileIcon'
import { AvatarStack } from './AvatarStack'
import type { Folder, File } from '../data/mockData'

interface DetailDrawerProps {
  isOpen: boolean
  onClose: () => void
  item: Folder | File | null
}

function isFolder(item: Folder | File): item is Folder {
  return item.type === 'folder'
}

export function DetailDrawer({ isOpen, onClose, item }: DetailDrawerProps) {
  return (
    <>
      {/* Backdrop para móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <aside
        className={`fixed lg:relative right-0 top-0 h-full w-[360px] bg-white border-l border-border-subtle z-50 lg:z-auto flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-full lg:w-0 lg:border-0'
        } overflow-hidden`}
      >
        {item && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle shrink-0">
              <h2 className="text-sm font-semibold text-text-primary">Details</h2>
              <button
                onClick={onClose}
                className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-bg-surface-subtle rounded-lg transition-colors"
                aria-label="Cerrar panel"
              >
                <X size={18} />
              </button>
            </div>

            {/* Contenido scrolleable */}
            <div className="flex-1 overflow-y-auto">
              {/* Preview grande */}
              <div className="px-5 py-8 flex flex-col items-center bg-bg-surface-subtle/50 border-b border-border-subtle">
                {isFolder(item) ? (
                  <div className="w-20 h-20 rounded-2xl bg-text-brand flex items-center justify-center mb-4 shadow-lg shadow-text-brand/20">
                    <HardDrive size={36} className="text-white" strokeWidth={1.5} />
                  </div>
                ) : (
                  <div className="mb-4">
                    <FileIcon format={item.format} size={72} />
                  </div>
                )}
                <h3 className="text-base font-semibold text-text-primary text-center px-4 leading-snug">
                  {item.name}
                </h3>
                <div className="text-xs text-text-secondary mt-1">
                  {isFolder(item) ? 'Folder' : item.format.toUpperCase() + ' file'}
                </div>
              </div>

              {/* Acciones rápidas */}
              <div className="px-5 py-4 border-b border-border-subtle">
                <div className="grid grid-cols-4 gap-2">
                  <ActionButton icon={Download} label="Download" />
                  <ActionButton icon={Share2} label="Share" />
                  <ActionButton icon={Star} label="Star" />
                  <ActionButton icon={Trash2} label="Trash" danger />
                </div>
              </div>

              {/* Información del archivo */}
              <div className="px-5 py-4 border-b border-border-subtle">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary mb-3">
                  File Information
                </div>
                <div className="space-y-3">
                  <InfoRow icon={User} label="Owner" value={isFolder(item) ? 'You' : item.owner.name} />
                  <InfoRow icon={Clock} label="Last modified" value={item.lastModified} />
                  {!isFolder(item) && (
                    <InfoRow icon={HardDrive} label="Size" value={item.size} />
                  )}
                  <InfoRow
                    icon={Link2}
                    label="Location"
                    value="My Drive"
                  />
                </div>
              </div>

              {/* Compartido con */}
              <div className="px-5 py-4 border-b border-border-subtle">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary mb-3">
                  Shared with
                </div>
                {isFolder(item) ? (
                  <div className="space-y-2.5">
                    {item.sharedWith.map((user) => (
                      <div key={user.id} className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                          style={{ backgroundColor: user.color }}
                        >
                          {user.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-text-primary truncate">
                            {user.name}
                          </div>
                          <div className="text-xs text-text-secondary">Can edit</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                      style={{ backgroundColor: item.owner.color }}
                    >
                      {item.owner.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-text-primary">
                        {item.owner.name}
                      </div>
                      <div className="text-xs text-text-secondary">Owner</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actividad reciente */}
              <div className="px-5 py-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary mb-3">
                  Recent Activity
                </div>
                <div className="space-y-3">
                  <ActivityItem
                    text="You opened this file"
                    time="2 hours ago"
                  />
                  <ActivityItem
                    text="Shared with team"
                    time="1 day ago"
                  />
                  <ActivityItem
                    text="File uploaded"
                    time="3 days ago"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {/* Estado vacío */}
        {!item && (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-14 h-14 rounded-full bg-bg-surface-subtle flex items-center justify-center mb-4">
              <Users size={24} className="text-text-secondary" />
            </div>
            <div className="text-sm font-semibold text-text-primary mb-1">
              No item selected
            </div>
            <div className="text-xs text-text-secondary">
              Select a file or folder to see its details
            </div>
          </div>
        )}
      </aside>
    </>
  )
}

function ActionButton({
  icon: Icon,
  label,
  danger = false,
}: {
  icon: React.ElementType
  label: string
  danger?: boolean
}) {
  return (
    <button
      className={`flex flex-col items-center gap-1 py-2 rounded-lg transition-colors ${
        danger
          ? 'text-red-500 hover:bg-red-50'
          : 'text-text-secondary hover:text-text-brand hover:bg-bg-surface-subtle'
      }`}
      title={label}
    >
      <Icon size={18} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  )
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={15} className="text-text-secondary shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-[11px] text-text-secondary">{label}</div>
        <div className="text-sm font-medium text-text-primary truncate">{value}</div>
      </div>
    </div>
  )
}

function ActivityItem({ text, time }: { text: string; time: string }) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div className="w-2 h-2 rounded-full bg-text-brand mt-1.5" />
        <div className="w-px flex-1 bg-border-subtle mt-1" />
      </div>
      <div className="pb-3 flex-1">
        <div className="text-sm text-text-primary">{text}</div>
        <div className="text-xs text-text-secondary mt-0.5">{time}</div>
      </div>
    </div>
  )
}