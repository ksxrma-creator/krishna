import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertOctagon, Laugh, RotateCcw, X } from 'lucide-react';

interface LogoWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LogoWarningModal({ isOpen, onClose }: LogoWarningModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-[999999]">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-zinc-900 border border-amber-500/30 rounded-2xl p-6 max-w-sm w-full shadow-2xl relative text-zinc-100"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Icon Banner */}
            <div className="flex items-center gap-3 mb-4 text-amber-400">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                <AlertOctagon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-amber-400">Scale Limit Violation</h3>
                <p className="text-[10px] text-zinc-400 block">Auditing code #404-BIGGER</p>
              </div>
            </div>

            {/* Error Message */}
            <p className="text-zinc-300 text-xs leading-relaxed mb-5">
              🛑 <strong className="text-amber-300 text-xs">Aesthetic Critical Limit Exceeded:</strong> Logo scale has crossed legal proportions! The target client experienced an immediate spike of total joy and subsequently fainted from the absolute size of the branding text.
            </p>

            {/* Bottom Actions */}
            <div className="flex gap-2 text-xs">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 px-4 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:shadow-lg active:scale-95"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Logo Proportions
              </button>
            </div>
            
            {/* Footer Joke */}
            <div className="mt-4 pt-2 border-t border-zinc-800 text-[9px] text-zinc-500 flex items-center gap-1">
              <Laugh className="w-3 h-3 text-amber-500" />
              Exposure values calculated and billed to your corporate invoice.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
