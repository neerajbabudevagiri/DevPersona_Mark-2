import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Rocket, FileDown, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';

export default function Hero() {
  const { isDark } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  // Floating particles
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles: HTMLDivElement[] = [];
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full pointer-events-none';
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.background = `rgba(${
        Math.random() > 0.5 ? '59, 130, 246' : '139, 92, 246'
      }, ${Math.random() * 0.4 + 0.1})`;
      particle.style.animation = `float ${Math.random() * 4 + 4}s ease-in-out infinite`;
      particle.style.animationDelay = `${Math.random() * 4}s`;
      container.appendChild(particle);
      particles.push(particle);
    }

    return () => {
      particles.forEach((p) => p.remove());
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Aurora Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'float 8s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-15"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'float 10s ease-in-out infinite reverse',
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animation: 'float 6s ease-in-out infinite',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 ${
            isDark
              ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
              : 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          Open to Opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
        >
          <span className={isDark ? 'text-text-primary' : 'text-light-text'}>Hi, I'm </span>
          <span className="gradient-text">{profile.firstName}</span>
        </motion.h1>

        {/* Full Name */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className={`text-lg sm:text-xl font-bold tracking-[0.2em] uppercase mb-6 ${
            isDark ? 'text-text-secondary' : 'text-light-text-secondary'
          }`}
        >
          {profile.name}
        </motion.p>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className={`text-xl sm:text-2xl md:text-3xl font-medium mb-6 ${
            isDark ? 'text-text-secondary' : 'text-light-text-secondary'
          }`}
        >
          {profile.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className={`text-base sm:text-lg max-w-3xl mx-auto mb-12 leading-relaxed ${
            isDark ? 'text-text-muted' : 'text-light-text-muted'
          }`}
        >
          {profile.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-accent-primary to-accent-nebula shadow-lg shadow-accent-primary/25 transition-shadow hover:shadow-xl hover:shadow-accent-primary/30"
          >
            <Rocket size={18} className="group-hover:rotate-12 transition-transform" />
            Explore Projects
          </motion.button>

          <motion.a
            href={profile.resumeUrl}
            download
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all border ${
              isDark
                ? 'border-cosmic-border-light text-text-primary hover:bg-white/5'
                : 'border-light-border text-light-text hover:bg-black/5'
            }`}
          >
            <FileDown size={18} />
            Download Resume
          </motion.a>

          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all border ${
              isDark
                ? 'border-cosmic-border text-text-secondary hover:text-accent-secondary hover:border-accent-secondary/30'
                : 'border-light-border text-light-text-secondary hover:text-accent-primary hover:border-accent-primary/30'
            }`}
          >
            <Mail size={18} />
            Contact Me
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className={`flex flex-col items-center gap-2 cursor-pointer ${
            isDark ? 'text-text-muted' : 'text-light-text-muted'
          }`}
          onClick={() =>
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
