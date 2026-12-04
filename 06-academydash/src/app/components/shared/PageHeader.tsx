import React from 'react';
import { Breadcrumb } from './Breadcrumb';

type PageHeaderProps = {
  title: string;
  breadcrumb: Array<{ label: string; href?: string; current?: boolean }>;
  action?: React.ReactNode;
};

export function PageHeader({ title, breadcrumb, action }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div>
        <h1 className="page-title">{title}</h1>
        <Breadcrumb items={breadcrumb} />
      </div>
      {action}
    </div>
  );
}