import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact via WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 18 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 grid place-items-center h-14 w-14 rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 animate-float"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-pulse-ring -z-10" />
      <MessageCircle className="h-6 w-6" />
    </motion.a>
  );
}
