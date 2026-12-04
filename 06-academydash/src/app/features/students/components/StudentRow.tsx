import type { Student } from '../types';
import { Avatar } from '@/app/components/ui/Avatar';
import { Checkbox } from '@/app/components/ui/Checkbox';
import { formatDate } from '@/app/lib/utils';

type StudentRowProps = {
  student: Student;
  isSelected: boolean;
  onToggleSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export function StudentRow({ student, isSelected, onToggleSelect, onEdit, onDelete }: StudentRowProps) {
  return (
    <tr className={isSelected ? 'selected' : ''}>
      <td>
        <Checkbox
          checked={isSelected}
          onChange={onToggleSelect}
          label={`Seleccionar ${student.name}`}
        />
      </td>
      <td>
        <div className="student-cell">
            <Avatar name={student.name} src={student.avatarUrl} color={student.color} />          <div>
            <div className="student-name">{student.name}</div>
            <div className="student-email">{student.email}</div>
          </div>
        </div>
      </td>
      <td className="num">{student.roll}</td>
      <td>{student.address}</td>
      <td className="num">{student.class}</td>
      <td className="num">{formatDate(student.dob)}</td>
      <td className="num">{student.phone}</td>
      <td>
        <div className="row-actions">
          <button className="action-btn danger" onClick={onDelete} aria-label={`Eliminar ${student.name}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" /><path d="M14 11v6" />
            </svg>
          </button>
          <button className="action-btn" onClick={onEdit} aria-label={`Editar ${student.name}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
}