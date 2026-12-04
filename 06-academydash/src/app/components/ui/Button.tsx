import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/app/lib/utils';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger';
  children: ReactNode;
};

export function Button({ variant = 'primary', className, children, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={cn('btn', `btn-${variant}`, className)} {...props}>
      {children}
    </button>
  );
}