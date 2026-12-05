import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { FileRow } from './FileRow'
import type { File, DriveItem } from '../data/mockData'

interface FileTableProps {
  files: File[]
  onCopyLink: () => void
  onSelectItem: (item: DriveItem) => void
  selectedItemId: string | null
  onDelete: (id: string) => void
  onStar: (id: string) => void
}

type SortField = 'name' | 'modifiedAt' | 'sizeBytes'
type SortDirection = 'asc' | 'desc'

export function FileTable({
  files,
  onCopyLink,
  onSelectItem,
  selectedItemId,
  onDelete,
  onStar,
}: FileTableProps) {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set())
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const handleCheck = (id: string) => {
    const next = new Set(checkedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setCheckedIds(next)
  }

  const handleSelectAll = () => {
    if (checkedIds.size === files.length) {
      setCheckedIds(new Set())
    } else {
      setCheckedIds(new Set(files.map((f) => f.id)))
    }
  }

  const sortedFiles = [...files].sort((a, b) => {
    const modifier = sortDirection === 'asc' ? 1 : -1

    if (sortField === 'name') {
      return a.name.localeCompare(b.name) * modifier
    }
    if (sortField === 'modifiedAt') {
      return (a.modifiedAt - b.modifiedAt) * modifier
    }
    if (sortField === 'sizeBytes') {
      return (a.sizeBytes - b.sizeBytes) * modifier
    }
    return 0
  })

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDirection === 'asc' ? (
      <ChevronUp size={14} className="inline ml-1" />
    ) : (
      <ChevronDown size={14} className="inline ml-1" />
    )
  }

  const allChecked = files.length > 0 && checkedIds.size === files.length
  const someChecked = checkedIds.size > 0 && checkedIds.size < files.length

  return (
    <div className="bg-white rounded-xl border border-border-subtle overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-bg-surface-subtle/50">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allChecked}
                  ref={(el) => {
                    if (el) el.indeterminate = someChecked
                  }}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-2 border-border-subtle text-text-brand focus:ring-text-brand/20 cursor-pointer"
                  aria-label="Select all files"
                />
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary cursor-pointer hover:text-text-primary select-none"
                onClick={() => handleSort('name')}
              >
                Name <SortIcon field="name" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Owners
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary cursor-pointer hover:text-text-primary select-none"
                onClick={() => handleSort('modifiedAt')}
              >
                Last Modified <SortIcon field="modifiedAt" />
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary cursor-pointer hover:text-text-primary select-none"
                onClick={() => handleSort('sizeBytes')}
              >
                File Size <SortIcon field="sizeBytes" />
              </th>
              <th className="w-24 px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {sortedFiles.map((file) => (
              <FileRow
                key={file.id}
                file={file}
                isChecked={checkedIds.has(file.id)}
                isSelected={selectedItemId === file.id}
                onCheck={() => handleCheck(file.id)}
                onSelect={() => onSelectItem(file)}
                onCopyLink={onCopyLink}
                onDelete={() => onDelete(file.id)}
                onStar={() => onStar(file.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}