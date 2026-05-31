import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Copy, Check, MessageSquareOff } from 'lucide-react';

interface ExcusesModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientQuoteText: string;
}

const FUNNY_EXCUSES = [
  "Actually, the blue looks colder because of your monitor's warm ambient light sensors correcting for cosmic microwave background radiation.",
  "That whitespace is actually non-interactive load-bearing negative air designed to hold up the footer.",
  "Making it 'pop' is historically classified as a federal typography violation under the 1996 Swiss Cursive Restriction Treaty.",
  "We did check with our bank, and they currently do not accept Exposure Coins, Instagram shoutouts, or LinkedIn references.",
  "The logo is scaled exactly to the golden ratio of our local sector's space-time lattice. Any larger and it would warp container margins.",
  "That wasn't a bug in the code; it was a physical layout performance experiment designed to filter out impatient end-users.",
  "We ran that concept by our AI feedback system and it gave us a 9.8/10 on the existential minimalism scale."
];

export function ExcusesModal({ isOpen, onClose, clientQuoteText }: ExcusesModalProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (excuse: string, index: number) => {
    navigator.clipboard.writeText(excuse);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-[9999991]">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-lg w-full shadow-2xl p-6 text-zinc-100 flex flex-col max-h-[85vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-805 pb-4 mb-4">
              <div className="flex items-center gap-2 text-indigo-400">
                <Sparkles className="w-5 h-5 animate-pulse" />
                <h3 className="font-bold text-sm uppercase tracking-wider">Designer Auto-Excusator™</h3>
              </div>
              <button
                onClick={onClose}
                className="text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer text-xs font-semibold px-2 py-1 hover:bg-zinc-900 rounded-lg"
              >
                Close
              </button>
            </div>

            {/* Simulated Complaint Context */}
            <div className="bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/80 mb-4 text-xs">
              <span className="text-rose-400 font-bold block mb-1">🚨 Client Complaint:</span>
              <p className="text-zinc-300 italic">&ldquo;{clientQuoteText || "Can you make it pop?"}&rdquo;</p>
            </div>

            <p className="text-[11px] text-zinc-400 mb-3 uppercase tracking-wider font-semibold">
              Select an optimized retort package to argue your budget options:
            </p>

            {/* List of Excuses */}
            <div className="space-y-2.5 overflow-y-auto flex-1 pr-1">
              {FUNNY_EXCUSES.map((excuse, index) => (
                <div
                  key={index}
                  className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/60 transition-all flex items-start justify-between gap-3 group"
                >
                  <p className="text-xs text-zinc-300 leading-relaxed">{excuse}</p>
                  <button
                    onClick={() => handleCopy(excuse, index)}
                    className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer shrink-0"
                    title="Copy excuse to clipboard"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-800 text-[10px] text-zinc-500 flex items-center justify-between">
              <span>Warning: Using the defense shield too often may result in corporate safety warnings.</span>
              <button
                onClick={onClose}
                className="px-3.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-bold rounded-lg cursor-pointer transition-all"
              >
                Cancel Retort
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
