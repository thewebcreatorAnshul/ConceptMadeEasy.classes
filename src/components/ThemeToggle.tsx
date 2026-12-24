import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#061F48]/10 bg-white text-[#061F48] transition-colors hover:border-[#D09515]/50 dark:border-white/10 dark:bg-[#0B2042] dark:text-[#F8F5ED] dark:hover:border-[#D09515]/50 cursor-pointer outline-none select-none overflow-hidden group"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Late-night Study Mode (Dark)'}
      aria-label="Toggle Theme"
    >
      {/* Background radial accent glow on hover */}
      <span className="absolute inset-0 bg-[#D09515]/5 dark:bg-[#D09515]/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-full pointer-events-none" />

      <motion.div
        initial={false}
        animate={{
          rotate: theme === 'dark' ? 180 : 0,
          scale: 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="relative h-5 w-5 flex items-center justify-center"
      >
        {theme === 'dark' ? (
          <Moon className="h-4.5 w-4.5 text-[#D09515] fill-[#D09515]/10" />
        ) : (
          <Sun className="h-4.5 w-4.5 text-[#D09515] fill-[#D09515]/10" />
        )}
      </motion.div>
    </button>
  );
}
