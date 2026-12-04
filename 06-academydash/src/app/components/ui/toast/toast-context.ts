import { createContext } from 'react';

export type ToastType = 'success' | 'danger' | 'warning';

export type ToastItemData = {
  id: string;
  message: string;
  type: ToastType;
};

export type ToastContextValue = {
  toasts: ToastItemData[];
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);