import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Types
export interface ApiError {
  message: string;
  code: string;
  error: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

interface ToastContextType {
  toasts: Toast[];
  showToast: (toast: Omit<Toast, 'id'>) => void;
  showSuccess: (title: string, message?: string) => void;
  showError: (title: string, message?: string) => void;
  showApiError: (error: ApiError | any) => void;
  removeToast: (id: string) => void;
}

interface ToastProviderProps {
  children: ReactNode;
}

// Context
const ToastContext = createContext<ToastContextType>({} as ToastContextType);

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const showToast = useCallback((toast: Omit<Toast, 'id'>) => {
    
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: Toast = {
      ...toast,
      id,
      duration: toast.duration || 10000,
    };


    setToasts(prev => {
      const updated = [...prev, newToast];
      return updated;
    });

    // Auto remove after duration
    setTimeout(() => {
      removeToast(id);
    }, newToast.duration);
  }, [removeToast]);

  const showSuccess = useCallback((title: string, message?: string) => {
    showToast({ type: 'success', title, message });
  }, [showToast]);

  const showError = useCallback((title: string, message?: string) => {
    showToast({ type: 'error', title, message});
  }, [showToast]);

  const showApiError = useCallback((error: ApiError | any) => {
    
    let title = 'Erro';
    let message = 'Ocorreu um erro inesperado';

    if (error?.response?.data) {
      const apiError = error.response.data;
      title = apiError.error || apiError.message || 'Erro';
      message = apiError.message || apiError.error;
    } else if (error?.message) {
      message = error.message;
      title = 'Erro';
    }

    showError(title, message);
  }, [showError]);

  const contextValue: ToastContextType = {
    toasts,
    showToast,
    showSuccess,
    showError,
    showApiError,
    removeToast,
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};