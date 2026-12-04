import { useCallback, useMemo, useState } from 'react';
import { generateStudents } from '../services/students.mock';
import type { Student } from '../types';

export type StudentInput = Omit<Student, 'id' | 'createdAt' | 'color' | 'email'>;
export type SortKey = 'name' | 'roll' | 'class';
export type SortDir = 'asc' | 'desc';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>(() => generateStudents(47));
  const [search, setSearchState] = useState('');
  const [dateFilter, setDateFilterState] = useState('30');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(10);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  // ✅ CORREGIDO: Ahora todos tienen sus llaves {} correctamente abiertas y cerradas
  const setSearch = useCallback((v: string) => {
    setSearchState(v);
    setPage(1);
  }, []);

  const setDateFilter = useCallback((v: string) => {
    setDateFilterState(v);
    setPage(1);
  }, []);

  const setPageSize = useCallback((v: number) => {
    setPageSizeState(v);
    setPage(1);
  }, []);

  const filtered = useMemo(() => {
    let list = [...students];

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(s => s.name.toLowerCase().includes(q) || String(s.roll).includes(q));
    }

    if (dateFilter !== 'all') {
      const cutoff = Date.now() - Number(dateFilter) * 86_400_000;
      list = list.filter(s => new Date(s.createdAt).getTime() >= cutoff);
    }

    if (sortKey) {
      list.sort((a, b) => {
        const av = sortKey === 'name' ? a.name.toLowerCase() : a[sortKey];
        const bv = sortKey === 'name' ? b.name.toLowerCase() : b[sortKey];
        const cmp = av < bv ? -1 : av > bv ? 1 : 0;
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }

    return list;
  }, [students, search, dateFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  
  const pageItems = useMemo(
    () => filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filtered, currentPage, pageSize]
  );

  const toggleSort = useCallback((key: SortKey) => {
    setSortKey(prevKey => {
      if (prevKey === key) {
        setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
        return prevKey;
      }
      setSortDir('asc');
      return key;
    });
    setPage(1);
  }, []);

  const addStudent = useCallback((data: StudentInput) => {
    const newStudent: Student = {
      ...data,
      id: `s-${Date.now()}`,
      email: `${data.name.toLowerCase().replace(/\s+/g, '.')}@ia.edu`,
      createdAt: new Date().toISOString(),
      color: '#6D1ED4',
    };
    setStudents(prev => [newStudent, ...prev]);
    // Garantiza que el nuevo registro sea visible
    setSearchState('');
    setDateFilterState('all');
    setPage(1);
  }, []);

  const updateStudent = useCallback((id: string, data: Partial<Student>) => {
    setStudents(prev => prev.map(s => (s.id === id ? { ...s, ...data } : s)));
  }, []);

  const deleteStudents = useCallback((ids: string[]) => {
    const idSet = new Set(ids);
    setStudents(prev => prev.filter(s => !idSet.has(s.id)));
    setSelected(prev => {
      const next = new Set(prev);
      ids.forEach(id => next.delete(id));
      return next;
    });
  }, []);

  const toggleSelect = useCallback((id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelected(prev => {
      const next = new Set(prev);
      const allSelected = pageItems.length > 0 && pageItems.every(s => prev.has(s.id));
      pageItems.forEach(s => (allSelected ? next.delete(s.id) : next.add(s.id)));
      return next;
    });
  }, [pageItems]);

  const clearFilters = useCallback(() => {
    setSearchState('');
    setDateFilterState('all');
    setPage(1);
  }, []);

  const clearSelection = useCallback(() => {
  setSelected(new Set());
  }, []);


  return {
    students: pageItems,
    total: filtered.length,
    page: currentPage,
    pageSize,
    totalPages,
    search,
    setSearch,
    dateFilter,
    setDateFilter,
    sortKey,
    sortDir,
    toggleSort,
    setPage,
    setPageSize,
    selected,
    toggleSelect,
    toggleSelectAll,
    clearFilters,
    addStudent,
    updateStudent,
    deleteStudents,
    clearSelection,
  };
}