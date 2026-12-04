import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Student } from '../types';
import type { StudentInput } from '../hooks/useStudents';
import { Modal } from '@/app/components/ui/Modal';
import { Button } from '@/app/components/ui/Button';
import { cn } from '@/app/lib/utils';

const EMPTY = { name: '', roll: '', class: '', address: '', dob: '', phone: '' };
const FORM_ID = 'student-form';

type StudentModalProps = {
  open: boolean;
  student: Student | null;
  existingStudents: Student[];
  onClose: () => void;
  onSave: (data: StudentInput) => void;
};

export function StudentModal({ open, student, existingStudents, onClose, onSave }: StudentModalProps) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setForm(
      student
        ? {
            name: student.name,
            roll: String(student.roll),
            class: student.class,
            address: student.address,
            dob: student.dob,
            phone: student.phone,
          }
        : EMPTY
    );
    setErrors({});
  }, [open, student]);

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.value }));

  const validate = (): Record<string, string> => {
    const errs: Record<string, string> = {};

    if (!form.name.trim()) {
      errs.name = 'Name is required';
    } else if (form.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    if (!form.roll.trim()) {
      errs.roll = 'Roll is required';
    } else {
      const rollNum = Number(form.roll);
      if (!Number.isInteger(rollNum) || rollNum <= 0) {
        errs.roll = 'Roll must be a positive integer';
      } else {
        const isDuplicate = existingStudents.some(
          s => s.roll === rollNum && s.id !== student?.id
        );
        if (isDuplicate) {
          errs.roll = 'This roll number already exists';
        }
      }
    }

    if (!form.class.trim()) {
      errs.class = 'Class is required';
    }

    if (form.phone && !/^\+?[\d\s\-()]{7,20}$/.test(form.phone)) {
      errs.phone = 'Invalid phone format';
    }

    if (form.dob) {
      const dobDate = new Date(form.dob);
      const now = new Date();
      const minAge = new Date(now.getFullYear() - 100, now.getMonth(), now.getDate());
      const maxAge = new Date(now.getFullYear() - 5, now.getMonth(), now.getDate());
      
      if (dobDate > now) {
        errs.dob = 'Date of birth cannot be in the future';
      } else if (dobDate < minAge) {
        errs.dob = 'Date of birth seems invalid';
      } else if (dobDate > maxAge) {
        errs.dob = 'Student must be at least 5 years old';
      }
    }

    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    onSave({
      name: form.name.trim(),
      roll: Number(form.roll),
      class: form.class.trim(),
      address: form.address.trim(),
      dob: form.dob,
      phone: form.phone.trim(),
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={student ? 'Edit Student' : 'Add Student'}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit" form={FORM_ID}>
            {student ? 'Update Student' : 'Save Student'}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="fName">Full Name *</label>
          <input
            id="fName"
            className={cn('form-input', errors.name && 'error')}
            value={form.name}
            onChange={set('name')}
            placeholder="e.g. Jessia Rose"
            autoFocus
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'err-name' : undefined}
          />
          {errors.name && <div className="form-error show" id="err-name" role="alert">{errors.name}</div>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="fRoll">Roll *</label>
            <input
              id="fRoll"
              type="number"
              min="1"
              step="1"
              className={cn('form-input', errors.roll && 'error')}
              value={form.roll}
              onChange={set('roll')}
              placeholder="e.g. 1024"
              aria-invalid={!!errors.roll}
              aria-describedby={errors.roll ? 'err-roll' : undefined}
            />
            {errors.roll && <div className="form-error show" id="err-roll" role="alert">{errors.roll}</div>}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fClass">Class *</label>
            <input
              id="fClass"
              className={cn('form-input', errors.class && 'error')}
              value={form.class}
              onChange={set('class')}
              placeholder="e.g. 10"
              aria-invalid={!!errors.class}
              aria-describedby={errors.class ? 'err-class' : undefined}
            />
            {errors.class && <div className="form-error show" id="err-class" role="alert">{errors.class}</div>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="fAddress">Address</label>
          <input
            id="fAddress"
            className="form-input"
            value={form.address}
            onChange={set('address')}
            placeholder="e.g. 23916 Washington Ave"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="fDob">Date of Birth</label>
            <input
              id="fDob"
              type="date"
              className={cn('form-input', errors.dob && 'error')}
              value={form.dob}
              onChange={set('dob')}
              aria-invalid={!!errors.dob}
              aria-describedby={errors.dob ? 'err-dob' : undefined}
            />
            {errors.dob && <div className="form-error show" id="err-dob" role="alert">{errors.dob}</div>}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fPhone">Phone</label>
            <input
              id="fPhone"
              type="tel"
              className={cn('form-input', errors.phone && 'error')}
              value={form.phone}
              onChange={set('phone')}
              placeholder="e.g. +1 555-0199"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
            />
            {errors.phone && <div className="form-error show" id="err-phone" role="alert">{errors.phone}</div>}
          </div>
        </div>
      </form>
    </Modal>
  );
}