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
  isStarred?: boolean
}

export interface File {
  id: string
  name: string
  type: 'file'
  format: 'doc' | 'sheet' | 'pdf' | 'image'
  owner: User
  lastModified: string
  size: string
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

export const mockFolders: Folder[] = [
  {
    id: 'f1',
    name: 'Design Files',
    type: 'folder',
    sharedWith: [mockUsers[1], mockUsers[2], mockUsers[3]],
    lastModified: '2 hours ago',
    isStarred: true,
  },
  {
    id: 'f2',
    name: 'Google Photos',
    type: 'folder',
    sharedWith: [mockUsers[0], mockUsers[4]],
    lastModified: '1 day ago',
  },
  {
    id: 'f3',
    name: 'Training Materials',
    type: 'folder',
    sharedWith: [mockUsers[2], mockUsers[3]],
    lastModified: '3 days ago',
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
    size: '2.4 MB',
    isStarred: true,
  },
  {
    id: 'file2',
    name: 'Q4 Financial Report',
    type: 'file',
    format: 'sheet',
    owner: mockUsers[1],
    lastModified: '1 day ago',
    size: '5.8 MB',
  },
  {
    id: 'file3',
    name: 'Brand Guidelines 2024',
    type: 'file',
    format: 'pdf',
    owner: mockUsers[2],
    lastModified: '2 days ago',
    size: '12.3 MB',
  },
  {
    id: 'file4',
    name: 'Product Mockups',
    type: 'file',
    format: 'image',
    owner: mockUsers[3],
    lastModified: '3 days ago',
    size: '45.2 MB',
  },
  {
    id: 'file5',
    name: 'Meeting Notes - Team Sync',
    type: 'file',
    format: 'doc',
    owner: mockUsers[4],
    lastModified: '4 days ago',
    size: '1.2 MB',
  },
  {
    id: 'file6',
    name: 'Budget Planning 2025',
    type: 'file',
    format: 'sheet',
    owner: mockUsers[0],
    lastModified: '5 days ago',
    size: '3.7 MB',
  },
  {
    id: 'file7',
    name: 'Contract Draft',
    type: 'file',
    format: 'pdf',
    owner: mockUsers[1],
    lastModified: '1 week ago',
    size: '890 KB',
  },
  {
    id: 'file8',
    name: 'Team Photo - Offsite',
    type: 'file',
    format: 'image',
    owner: mockUsers[2],
    lastModified: '1 week ago',
    size: '8.4 MB',
  },
]