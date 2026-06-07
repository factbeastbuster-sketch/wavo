'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import { cn } from '@/lib/utils/cn';
import { X } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface ToastContextValue {
  toast: (message: string, type?: Toast['type']) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: Toast['type'] = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-lg border shadow-2xl min-w-[300px] animate-in fade-in slide-in-from-right duration-200',
              'bg-bg-surface text-sm',
              t.type === 'success' && 'border-green/30',
              t.type === 'error' && 'border-red/30',
              t.type === 'warning' && 'border-yellow/30',
              t.type === 'info' && 'border-border-bright',
            )}
          >
            <span
              className={cn(
                'flex-shrink-0',
                t.type === 'success' && 'text-green',
                t.type === 'error' && 'text-red',
                t.type === 'warning' && 'text-yellow',
                t.type === 'info' && 'text-text-secondary',
              )}
            >
              {t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : t.type === 'warning' ? '!' : 'i'}
            </span>
            <span className="flex-1 text-text-primary">{t.message}</span>
            <button onClick={() => removeToast(t.id)} className="text-text-muted hover:text-text-secondary">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}