import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CME_CONTACT } from '../data/credentials';

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  const welcomeMessage =
    'Hello Concept Made Easy Classes, I would like to enquire about classes, schedules, and learning programmes.';
  const whatsappUrl = `https://wa.me/${CME_CONTACT.whatsappNumber}?text=${encodeURIComponent(welcomeMessage)}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-72 rounded-2xl border border-[#061F48]/12 bg-white p-4 text-left shadow-2xl dark:border-white/15 dark:bg-[#0B2042]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6B0C] dark:text-[#ECC76A]">
                  Admissions Support
                </p>
                <p className="mt-1 text-sm font-bold text-[#061F48] dark:text-white">
                  Questions about a batch?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-[#64748B] hover:bg-[#F8F5ED] hover:text-[#061F48] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                aria-label="Close WhatsApp prompt"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
              Message our coordinator directly on WhatsApp for batch timings, fee details, or scholarship guidance.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#061F48] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-12 items-center gap-2 rounded-full border border-[#061F48]/10 bg-[#061F48] px-4 text-xs font-bold text-white shadow-lg transition-all hover:bg-[#0D326D] dark:border-[#D09515]/30 dark:bg-[#D09515] dark:text-[#061F48] dark:hover:bg-[#E4AD2E] cursor-pointer"
        aria-label="Open WhatsApp admissions support"
        aria-expanded={open}
      >
        <MessageCircle className="h-4.5 w-4.5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
