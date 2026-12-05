import { motion } from 'motion/react';
import { getWhatsAppUrl } from '../data/restaurant';
import { WhatsAppIcon } from './WhatsAppIcon';
import { LUXURY_EASE } from './MotionPrimitives';

export function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.45, ease: LUXURY_EASE }}
      className="fixed bottom-5 right-5 z-40"
    >
      <motion.span
        aria-hidden="true"
        animate={{ scale: [1, 1.28, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
      />
      <motion.a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp — Chat with Pizza Vibes"
        title="Order on WhatsApp"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.18, ease: LUXURY_EASE }}
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/50 transition-colors hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C400]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </motion.a>
    </motion.div>
  );
}
