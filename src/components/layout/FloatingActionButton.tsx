import { motion } from 'framer-motion';
import { FileDown } from 'lucide-react';
import { profile } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';

export default function FloatingActionButton() {
  const { isDark } = useTheme();

  return (
    <motion.a
      href={profile.resumeUrl}
      download
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      whileHover={{ scale: 1.1, y: -4 }}
      whileTap={{ scale: 0.9 }}
      className={`fixed bottom-6 right-6 z-40 p-4 rounded-2xl shadow-2xl transition-colors ${
        isDark
          ? 'bg-gradient-to-br from-accent-primary to-accent-nebula text-white glow-blue'
          : 'bg-gradient-to-br from-accent-primary to-accent-nebula text-white shadow-accent-primary/30'
      }`}
      aria-label="Download Resume"
    >
      <FileDown size={22} />
    </motion.a>
  );
}
