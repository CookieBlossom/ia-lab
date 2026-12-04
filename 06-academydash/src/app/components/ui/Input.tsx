import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactNode;
};

export function Input({ icon, className = '', ...props }: InputProps) {
  return (
    <div className="local-search" style={{ position: 'relative' }}>
      {icon && (
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}>
          {icon}
        </span>
      )}
      <input
        className={`form-input ${className}`}
        style={{ paddingLeft: icon ? 38 : 14 }}
        {...props}
      />
    </div>
  );
}