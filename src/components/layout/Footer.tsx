import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { socials } from '../../data/socials';
import { profile } from '../../data/profile';
import * as LucideIcons from 'lucide-react';

export default function Footer() {
  const { isDark } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[iconName];
    return Icon ? <Icon size={18} /> : null;
  };

  return (
    <footer
      className={`relative py-12 px-4 border-t ${
        isDark ? 'bg-cosmic-secondary border-cosmic-border' : 'bg-light-secondary border-light-border'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Name & Copyright */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">
              <span className="gradient-text">{profile.name}</span>
            </h3>
            <p className={`text-sm flex items-center gap-1 justify-center md:justify-start ${
              isDark ? 'text-text-secondary' : 'text-light-text-secondary'
            }`}>
              Made with <Heart size={14} className="text-accent-rose fill-accent-rose" /> ©{' '}
              {new Date().getFullYear()}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socials.slice(0, 4).map((social) => (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2.5 rounded-xl transition-colors ${
                  isDark
                    ? 'bg-cosmic-card hover:bg-cosmic-card-hover text-text-secondary hover:text-text-primary'
                    : 'bg-light-card hover:bg-light-card-hover text-light-text-secondary hover:text-light-text'
                }`}
                aria-label={social.label}
              >
                {getIcon(social.icon)}
              </motion.a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <motion.a
              href={profile.resumeUrl}
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-accent-primary to-accent-nebula text-white"
            >
              Resume
            </motion.a>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2.5 rounded-xl transition-colors ${
                isDark
                  ? 'bg-cosmic-card hover:bg-cosmic-card-hover text-text-secondary hover:text-accent-primary'
                  : 'bg-light-card hover:bg-light-card-hover text-light-text-secondary hover:text-accent-primary'
              }`}
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
