import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useObservability } from '../../context/ObservabilityContext';

export const CoverageHud: React.FC = () => {
  const { toastMessage } = useObservability();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          className="ribbon-card fixed right-4 bottom-6 z-[var(--z-toast)] flex max-w-sm items-center gap-2.5 px-4 py-3 text-xs text-[var(--color-ink)] sm:right-6"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-healthy)]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
