import type { Student } from '../types';
import type { SortDir, SortKey } from '../hooks/useStudents';
import { StudentRow } from './StudentRow';
import { Checkbox } from '@/app/components/ui/Checkbox';
import { Pagination } from '@/app/components/ui/Pagination';
import { Select } from '@/app/components/ui/Select';
import { Button } from '@/app/components/ui/Button';
import { cn } from '@/app/lib/utils';

type StudentsTableProps = {
  students: Student[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  selected: Set<string>;
  sortKey: SortKey | null;
  sortDir: SortDir;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onSort: (key: SortKey) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  onClearFilters: () => void;
  onClearSelection: () => void;
};

export function StudentsTable(props: StudentsTableProps) {
  const {
    students, total, page, pageSize, totalPages, selected,
    sortKey, sortDir, onPageChange, onPageSizeChange,
    onToggleSelect, onToggleSelectAll, onSort, onEdit, onDelete,
    onClearFilters, onClearSelection,
  } = props;

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <h3>No students found</h3>
        <p>Try adjusting your search or filters</p>
        <Button variant="ghost" onClick={onClearFilters}>Clear filters</Button>
      </div>
    );
  }

  const allSelected = students.every(s => selected.has(s.id));
  const someSelected = students.some(s => selected.has(s.id));
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const sortIcon = (key: SortKey) =>
    sortKey === key ? (sortDir === 'asc' ? '↑' : '↓') : '↕';

  const SortableHeader = ({ sortKeyVal, label }: { sortKeyVal: SortKey; label: string }) => (
    <th>
      <button
        type="button"
        className={cn('sort-button', sortKey === sortKeyVal && 'sorted')}
        onClick={() => onSort(sortKeyVal)}
        aria-sort={sortKey === sortKeyVal ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
      >
        {label} <span className="sort-ind">{sortIcon(sortKeyVal)}</span>
      </button>
    </th>
  );

  return (
    <>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <Checkbox
                  checked={allSelected}
                  indeterminate={!allSelected && someSelected}
                  onChange={onToggleSelectAll}
                  label="Select all students on this page"
                />
              </th>
              <SortableHeader sortKeyVal="name" label="STUDENTS NAME" />
              <SortableHeader sortKeyVal="roll" label="ROLL" />
              <th>ADDRESS</th>
              <SortableHeader sortKeyVal="class" label="CLASS" />
              <th>DATE OF BIRTH</th>
              <th>PHONE</th>
              <th style={{ textAlign: 'right' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <StudentRow
                key={student.id}
                student={student}
                isSelected={selected.has(student.id)}
                onToggleSelect={() => onToggleSelect(student.id)}
                onEdit={() => onEdit(student)}
                onDelete={() => onDelete(student)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          Showing <strong>{start}</strong>–<strong>{end}</strong> of <strong>{total}</strong> students
        </div>
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
        <Select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          aria-label="Records per page"
        >
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
          <option value={50}>50 / page</option>
        </Select>
      </div>
    </>
  );
}