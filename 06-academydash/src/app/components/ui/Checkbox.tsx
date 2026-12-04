import { cn } from '@/app/lib/utils';

type CheckboxProps = {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: () => void;
  label: string;
  className?: string;
};

export function Checkbox({ checked = false, indeterminate = false, onChange, label, className }: CheckboxProps) {
  return (
    <span
      className={cn('checkbox', indeterminate ? 'indeterminate' : checked && 'checked', className)}
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      aria-label={label}
      tabIndex={0}
      onClick={onChange}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onChange?.();
        }
      }}
    />
  );
}