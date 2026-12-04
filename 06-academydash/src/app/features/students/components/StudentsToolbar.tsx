import React from 'react';
import { SearchInput } from '../../../components/shared/SearchInput';
import { Select } from '../../../components/ui/Select';

type StudentsToolbarProps = {
  search: string;
  dateFilter: string;
  onSearchChange: (value: string) => void;
  onDateFilterChange: (value: string) => void;
};

export function StudentsToolbar({ search, dateFilter, onSearchChange, onDateFilterChange }: StudentsToolbarProps) {
  return (
    <div className="card-toolbar">
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="Search by name or roll"
      />
      <Select value={dateFilter} onChange={(e) => onDateFilterChange(e.target.value)}>
        <option value="all">All time</option>
        <option value="7">Last 7 days</option>
        <option value="30">Last 30 days</option>
        <option value="90">Last 90 days</option>
      </Select>
    </div>
  );
}