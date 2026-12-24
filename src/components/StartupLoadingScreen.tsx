import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Sparkles, Zap } from 'lucide-react';

const STAGES = [
  { at: 18, label: 'Preparing your learning environment', icon: BookOpen },
  { at: 48, label: 'Loading classes, tests & study tools', icon: GraduationCap },
  { at: 78, label: 'Connecting your CME experience', icon: Zap },
  { at: 100, label: 'Everything is ready. Let’s learn.', icon: Sparkles },
];

/**
 * Optional branded intro screen.
 * Intentionally does NOT block first paint on normal page loads; it only
 * displays when manually triggered via the `cme_trigger_startup_screen` event
 * (e.g. from the Command Palette or footer link) or when `forceShow` is true.
 */
export default function StartupLoadingScreen({
  onComplete,
  forceShow = false,
}: {
  onComplete?: () => void;
  forceShow?: boolean;
}) {
  const [visible, setVisible] = useState(forceShow);
  const [progress, setProgress] = useState(0);

  const finish = React.useCallback(() => {
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!forceShow) return;
    const start = Date.now();
    const duration = 2000;
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.floor(((Date.now() - start) / duration) * 100));
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        window.setTimeout(finish, 300);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [finish, forceShow]);

  useEffect(() => {
    let timer: number | undefined;
    const reopen = () => {
      setProgress(0);
      setVisible(true);
      const start = Date.now();
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(() => {
        const next = Math.min(100, Math.floor(((Date.now() - start) / 1800) * 100));
        setProgress(next);
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(finish, 280);
        }
      }, 24);
    };
    window.addEventListener('cme_trigger_startup_screen', reopen);
    return () => {
      window.removeEventListener('cme_trigger_startup_screen', reopen);
      if (timer) window.clearInterval(timer);
    };
  }, [finish]);

  if (!visible) return null;
  const stage = STAGES.find((item) => progress <= item.at) ?? STAGES[STAGES.length - 1];
  const Icon = stage.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.35 } }}
        className="fixed inset-0 z-[99999] overflow-hidden bg-[#F8F5ED] text-[#061F48]"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative z-10 flex min-h-full flex-col items-center justify-between px-5 py-7 sm:px-8 sm:py-10">
          <div className="flex w-full max-w-5xl items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#061F48]/60">
              <span className="h-2 w-2 rounded-full bg-[#D09515]" /> Concept Made Easy Classes
            </div>
            <button
              type="button"
              onClick={finish}
              className="rounded-full border border-[#061F48]/12 bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#061F48]/75 transition hover:text-[#061F48] cursor-pointer"
            >
              Skip <ArrowRight className="ml-1 inline h-3 w-3" />
            </button>
          </div>

          <div className="w-full max-w-xl text-center">
            <div className="mx-auto inline-flex rounded-3xl border border-[#061F48]/10 bg-white p-5 shadow-lg">
              <img
                src="/cme-logo.jpg"
                alt="Concept Made Easy Classes"
                className="h-28 w-auto max-w-[240px] rounded-xl object-contain sm:h-32"
              />
            </div>
            <h2 className="mt-6 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#061F48] sm:text-4xl">
              Understand. <span className="text-[#B58010]">Learn.</span> Succeed.
            </h2>

            <div className="mt-8 rounded-2xl border border-[#061F48]/10 bg-white p-5 text-left shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-xl bg-[#F7EED3] p-2 text-[#9A6B0C]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="truncate text-xs font-semibold text-[#061F48]/80">{stage.label}</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#9A6B0C]">{progress}%</span>
              </div>
              <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-[#061F48]/10">
                <div
                  className="h-full rounded-full bg-[#D09515] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3.5 grid grid-cols-3 gap-2 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                {['Learning', 'Classroom', 'Ready'].map((item, i) => (
                  <div key={item} className="flex items-center justify-center gap-1.5">
                    <CheckCircle2
                      className={`h-3 w-3 ${progress >= [20, 55, 90][i] ? 'text-[#D09515]' : 'text-[#061F48]/15'}`}
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
            © {new Date().getFullYear()} Concept Made Easy Classes
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
