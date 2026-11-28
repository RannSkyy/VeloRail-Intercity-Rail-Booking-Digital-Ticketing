import { AnimatePresence, motion } from 'motion/react';

interface BackToTopButtonProps {
  visible: boolean;
  label: string;
  onClick: () => void;
}

export function BackToTopButton({
  visible,
  label,
  onClick,
}: BackToTopButtonProps) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label={label}
          initial={{ opacity: 0, y: 16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={onClick}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#0f1712] hover:bg-[#1e6b3a] text-white shadow-lg ring-1 ring-[#6ee787]/35 text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a]"
        >
          <i className="ri-arrow-up-line text-base text-[#6ee787]" aria-hidden="true" />
          <span className="hidden sm:inline">{label}</span>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
