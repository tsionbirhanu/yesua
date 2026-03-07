import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const icons = {
    success: <CheckCircle className="text-green-500" size={20} />,
    error: <XCircle className="text-red-500" size={20} />,
    info: <Info className="text-blue-500" size={20} />,
  };

  const bgColors = {
    success: 'bg-green-50 border-green-100',
    error: 'bg-red-50 border-red-100',
    info: 'bg-blue-50 border-blue-100',
  };

  return (
    <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 p-4 rounded-xl border shadow-xl ${bgColors[type]} animate-in slide-in-from-right duration-300`}>
      {icons[type]}
      <p className="text-sm font-semibold text-gray-800 pr-4">{message}</p>
      <button 
        onClick={onClose}
        className="p-1 text-gray-400 hover:text-gray-900 rounded-md transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default Toast;

