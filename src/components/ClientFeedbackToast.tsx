import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, Flame, MessageSquare, Sparkles } from 'lucide-react';
import { ClientQuote } from '../types';

interface ClientFeedbackToastProps {
  toast: ClientQuote | null;
  onClose: () => void;
  onArgument: () => void;
}

export function ClientFeedbackToast({ toast, onClose, onArgument }: ClientFeedbackToastProps) {
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'high':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'medium':
        return 'text-indigo-600 bg-indigo-55/10 border-indigo-200';
      default:
        return 'text-emerald-600 bg-emerald-50 border-emerald-250';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <Flame className="w-4 h-4 text-rose-500 animate-bounce" />;
      case 'high':
        return <AlertCircle className="w-4 h-4 text-amber-500 animate-pulse" />;
      default:
        return <MessageSquare className="w-4 h-4 text-indigo-500" />;
    }
  };

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          id="client-toast"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 250 }}
          className="absolute bottom-6 right-6 max-w-sm w-full bg-white text-zinc-900 rounded-2xl shadow-xl border border-zinc-200/80 p-5 z-[2147483647]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5">
              {getSeverityIcon(toast.severity)}
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                Client Rage Simulator
              </span>
            </div>
            
            <div className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full border ${getSeverityStyle(toast.severity)}`}>
              {toast.severity}
            </div>
          </div>

          {/* Quote Body */}
          <div className="mt-3.5 mb-2">
            <p className="text-zinc-800 font-medium text-xs leading-relaxed select-all">
              &ldquo;{toast.text}&rdquo;
            </p>
          </div>

          {/* Metadata Badges */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-100">
            <div className="flex gap-1">
              <span className="text-[10px] text-zinc-500 bg-zinc-100 rounded-md px-1.5 py-0.5 font-semibold">
                Emotion: {toast.emotion}
              </span>
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={onArgument}
                className="text-[10px] text-indigo-600 hover:text-indigo-700 font-extrabold cursor-pointer transition-all hover:underline"
              >
                Reply with excuse
              </button>
              <span className="text-zinc-300 text-xs">|</span>
              <button
                onClick={onClose}
                className="text-[10px] text-zinc-500 hover:text-zinc-700 font-semibold cursor-pointer transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
