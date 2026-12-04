import React from 'react';

type BreadcrumbProps = {
  items: Array<{ label: string; href?: string; current?: boolean }>;
};

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="sep">/</span>}
          {item.current ? (
            <span className="current">{item.label}</span>
          ) : (
            <a href={item.href || '#'}>{item.label}</a>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}