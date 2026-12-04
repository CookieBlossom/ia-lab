import { useState } from 'react';
import type { Student } from './types';
import type { StudentInput } from './hooks/useStudents';
import { useStudents } from './hooks/useStudents';
import { useToast } from '@/app/components/ui/toast/useToast';
import { PageHeader } from '@/app/components/shared/PageHeader';
import { Button } from '@/app/components/ui/Button';
import { Modal } from '@/app/components/ui/Modal';
import { StudentsToolbar } from './components/StudentsToolbar';
import { BulkActionsBar } from './components/BulkActionBar';
import { StudentsTable } from './components/StudentsTable';
import { StudentModal } from './components/StudentModal';

export function StudentsPage() {
  const s = useStudents();
  const { addToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingIds, setPendingIds] = useState<string[]>([]);

  const handleSave = (data: StudentInput) => {
    if (editing) {
      s.updateStudent(editing.id, data);
      addToast('Student updated successfully');
    } else {
      s.addStudent(data);
      addToast('Student added successfully');
    }
    setModalOpen(false);
    setEditing(null);
  };

  const askDelete = (ids: string[]) => {
    setPendingIds(ids);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    s.deleteStudents(pendingIds);
    addToast(pendingIds.length === 1 ? 'Student deleted' : `${pendingIds.length} students deleted`, 'danger');
    setConfirmOpen(false);
    setPendingIds([]);
  };

  return (
    <>
      <PageHeader
        title="Students List"
        breadcrumb={[{ label: 'Home', href: '#' }, { label: 'Students', current: true }]}
        action={
          <Button onClick={() => { setEditing(null); setModalOpen(true); }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Students
          </Button>
        }
      />

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Students Information</h2>
          <StudentsToolbar
            search={s.search}
            dateFilter={s.dateFilter}
            onSearchChange={s.setSearch}
            onDateFilterChange={s.setDateFilter}
          />
        </div>

        <BulkActionsBar
          count={s.selected.size}
          onDelete={() => askDelete([...s.selected])}
          onClear={s.clearSelection}
        />

        <StudentsTable
          students={s.students}
          total={s.total}
          page={s.page}
          pageSize={s.pageSize}
          totalPages={s.totalPages}
          selected={s.selected}
          sortKey={s.sortKey}
          sortDir={s.sortDir}
          onPageChange={s.setPage}
          onPageSizeChange={s.setPageSize}
          onToggleSelect={s.toggleSelect}
          onToggleSelectAll={s.toggleSelectAll}
          onSort={s.toggleSort}
          onEdit={(student) => { setEditing(student); setModalOpen(true); }}
          onDelete={(student) => askDelete([student.id])}
          onClearFilters={s.clearFilters}
          onClearSelection={s.clearSelection}
        />
      </div>

      <StudentModal
        open={modalOpen}
        student={editing}
        existingStudents={s.allStudents}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        onSave={handleSave}
      />

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        maxWidth={420}
        title={pendingIds.length === 1 ? 'Delete student' : `Delete ${pendingIds.length} students`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete}>Delete</Button>
          </>
        }
      >
        <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>
          {pendingIds.length === 1
            ? 'Are you sure you want to delete this student? This action cannot be undone.'
            : `Are you sure you want to delete ${pendingIds.length} students? This action cannot be undone.`}
        </p>
      </Modal>
    </>
  );
}