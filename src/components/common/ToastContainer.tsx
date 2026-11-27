import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useAuth();

  return (
    <div className="fixed left-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className={`glass-panel flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${
              toast.type === 'success'
                ? 'border-[#530a77]/30 text-[#2B063E]'
                : toast.type === 'error'
                ? 'border-rose-300 bg-rose-50/95 text-rose-900'
                : 'border-[#530a77]/20 text-[#2B063E]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === 'success' && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#530a77]" />
              )}
              {toast.type === 'error' && (
                <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600" />
              )}
              {toast.type === 'info' && <Info className="h-5 w-5 shrink-0 text-[#530a77]" />}
              <span>{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="إغلاق الإشعار"
              className="rounded-lg p-1 text-[#6D577A] hover:bg-[#530a77]/10 hover:text-[#2B063E]"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
