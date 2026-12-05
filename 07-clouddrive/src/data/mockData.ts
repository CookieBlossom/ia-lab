// src/data/mockData.ts

export interface User {
  id: string
  name: string
  avatar: string
  color: string
}

export interface Folder {
  id: string
  name: string
  type: 'folder'
  sharedWith: User[]
  lastModified: string
  modifiedAt: number
  isStarred?: boolean
}

export interface File {
  id: string
  name: string
  type: 'file'
  format: 'doc' | 'sheet' | 'pdf' | 'image'
  owner: User
  lastModified: string
  modifiedAt: number
  size: string
  sizeBytes: number
  isStarred?: boolean
}

export type DriveItem = Folder | File

export const mockUsers: User[] = [
  { id: 'u1', name: 'Jessica', avatar: 'J', color: '#1A5FD0' },
  { id: 'u2', name: 'Alex', avatar: 'A', color: '#22C55E' },
  { id: 'u3', name: 'Maria', avatar: 'M', color: '#F59E0B' },
  { id: 'u4', name: 'David', avatar: 'D', color: '#EF4444' },
  { id: 'u5', name: 'Sarah', avatar: 'S', color: '#8B5CF6' },
]

const now = Date.now()
const hour = 3600 * 1000
const day = 24 * hour

export const mockFolders: Folder[] = [
  {
    id: 'f1',
    name: 'Design Files',
    type: 'folder',
    sharedWith: [mockUsers[1], mockUsers[2], mockUsers[3]],
    lastModified: '2 hours ago',
    modifiedAt: now - 2 * hour,
    isStarred: true,
  },
  {
    id: 'f2',
    name: 'Google Photos',
    type: 'folder',
    sharedWith: [mockUsers[0], mockUsers[4]],
    lastModified: '1 day ago',
    modifiedAt: now - 1 * day,
  },
  {
    id: 'f3',
    name: 'Training Materials',
    type: 'folder',
    sharedWith: [mockUsers[2], mockUsers[3]],
    lastModified: '3 days ago',
    modifiedAt: now - 3 * day,
  },
]

export const mockFiles: File[] = [
  {
    id: 'file1',
    name: 'Project Summary For English Class',
    type: 'file',
    format: 'doc',
    owner: mockUsers[0],
    lastModified: '2 hours ago',
    modifiedAt: now - 2 * hour,
    size: '2.4 MB',
    sizeBytes: 2.4 * 1024 * 1024,
    isStarred: true,
  },
  {
    id: 'file2',
    name: 'Q4 Financial Report',
    type: 'file',
    format: 'sheet',
    owner: mockUsers[1],
    lastModified: '1 day ago',
    modifiedAt: now - 1 * day,
    size: '5.8 MB',
    sizeBytes: 5.8 * 1024 * 1024,
  },
  {
    id: 'file3',
    name: 'Brand Guidelines 2024',
    type: 'file',
    format: 'pdf',
    owner: mockUsers[2],
    lastModified: '2 days ago',
    modifiedAt: now - 2 * day,
    size: '12.3 MB',
    sizeBytes: 12.3 * 1024 * 1024,
  },
  {
    id: 'file4',
    name: 'Product Mockups',
    type: 'file',
    format: 'image',
    owner: mockUsers[3],
    lastModified: '3 days ago',
    modifiedAt: now - 3 * day,
    size: '45.2 MB',
    sizeBytes: 45.2 * 1024 * 1024,
  },
  {
    id: 'file5',
    name: 'Meeting Notes - Team Sync',
    type: 'file',
    format: 'doc',
    owner: mockUsers[4],
    lastModified: '4 days ago',
    modifiedAt: now - 4 * day,
    size: '1.2 MB',
    sizeBytes: 1.2 * 1024 * 1024,
  },
  {
    id: 'file6',
    name: 'Budget Planning 2025',
    type: 'file',
    format: 'sheet',
    owner: mockUsers[0],
    lastModified: '5 days ago',
    modifiedAt: now - 5 * day,
    size: '3.7 MB',
    sizeBytes: 3.7 * 1024 * 1024,
  },
  {
    id: 'file7',
    name: 'Contract Draft',
    type: 'file',
    format: 'pdf',
    owner: mockUsers[1],
    lastModified: '1 week ago',
    modifiedAt: now - 7 * day,
    size: '890 KB',
    sizeBytes: 890 * 1024,
  },
  {
    id: 'file8',
    name: 'Team Photo - Offsite',
    type: 'file',
    format: 'image',
    owner: mockUsers[2],
    lastModified: '1 week ago',
    modifiedAt: now - 7 * day,
    size: '8.4 MB',
    sizeBytes: 8.4 * 1024 * 1024,
  },
]

// Archivos de "Computers" (sincronizados desde dispositivos)
export const mockComputers: File[] = [
  {
    id: 'comp1',
    name: 'MacBook Pro - Desktop Backup',
    type: 'file',
    format: 'image',
    owner: mockUsers[0],
    lastModified: '1 hour ago',
    modifiedAt: now - 1 * hour,
    size: '2.1 GB',
    sizeBytes: 2.1 * 1024 * 1024 * 1024,
  },
  {
    id: 'comp2',
    name: 'Work Laptop - Documents',
    type: 'file',
    format: 'doc',
    owner: mockUsers[0],
    lastModified: '3 hours ago',
    modifiedAt: now - 3 * hour,
    size: '450 MB',
    sizeBytes: 450 * 1024 * 1024,
  },
]

// Archivos de "Backups"
export const mockBackups: File[] = [
  {
    id: 'bk1',
    name: 'Full System Backup - Nov 2026',
    type: 'file',
    format: 'doc',
    owner: mockUsers[0],
    lastModified: '2 days ago',
    modifiedAt: now - 2 * day,
    size: '18.4 GB',
    sizeBytes: 18.4 * 1024 * 1024 * 1024,
  },
  {
    id: 'bk2',
    name: 'Photos Backup - October',
    type: 'file',
    format: 'image',
    owner: mockUsers[0],
    lastModified: '1 week ago',
    modifiedAt: now - 7 * day,
    size: '6.2 GB',
    sizeBytes: 6.2 * 1024 * 1024 * 1024,
  },
]

// Archivos en "Trash"
export const mockTrash: File[] = [
  {
    id: 'tr1',
    name: 'Old Presentation Draft',
    type: 'file',
    format: 'pdf',
    owner: mockUsers[0],
    lastModified: '3 days ago',
    modifiedAt: now - 3 * day,
    size: '4.5 MB',
    sizeBytes: 4.5 * 1024 * 1024,
  },
  {
    id: 'tr2',
    name: 'Unused Logo Variants',
    type: 'file',
    format: 'image',
    owner: mockUsers[0],
    lastModified: '5 days ago',
    modifiedAt: now - 5 * day,
    size: '12.8 MB',
    sizeBytes: 12.8 * 1024 * 1024,
  },
]