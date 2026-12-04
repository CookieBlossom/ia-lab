import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { FileRow } from './FileRow'
import type { File, DriveItem } from '../data/mockData'
interface FileTableProps {
  files: File[]
  onCopyLink: () => void
  onSelectItem: (item: DriveItem) => void
  selectedItemId: string | null
}

type SortField = 'name' | 'lastModified' | 'size'
type SortDirection = 'asc' | 'desc'

export function FileTable({ files, onCopyLink, onSelectItem, selectedItemId }: FileTableProps) {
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

  const handleRowClick = (file: File) => {
    onSelectItem(file)
  }

  const sortedFiles = [...files].sort((a, b) => {
    const modifier = sortDirection === 'asc' ? 1 : -1

    if (sortField === 'name') {
      return a.name.localeCompare(b.name) * modifier
    } else if (sortField === 'lastModified') {
      return a.lastModified.localeCompare(b.lastModified) * modifier
    } else if (sortField === 'size') {
      const sizeA = parseFloat(a.size)
      const sizeB = parseFloat(b.size)
      return (sizeA - sizeB) * modifier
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

  return (
    <div className="bg-white rounded-xl border border-border-subtle overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-bg-surface-subtle/50">
            <tr>
              <th className="w-12 px-4 py-3"></th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary cursor-pointer hover:text-text-primary"
                onClick={() => handleSort('name')}
              >
                Name <SortIcon field="name" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Owners
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary cursor-pointer hover:text-text-primary"
                onClick={() => handleSort('lastModified')}
              >
                Last Modified <SortIcon field="lastModified" />
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary cursor-pointer hover:text-text-primary"
                onClick={() => handleSort('size')}
              >
                File Size <SortIcon field="size" />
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
                onSelect={() => handleRowClick(file)}
                onCopyLink={onCopyLink}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}