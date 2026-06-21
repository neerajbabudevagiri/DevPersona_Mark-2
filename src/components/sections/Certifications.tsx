import { motion } from 'framer-motion';
import { ExternalLink, Award, Calendar, Building2 } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { certifications } from '../../data/certifications';
import { useTheme } from '../../hooks/useTheme';
import { staggerContainer, staggerItem, hoverElevation } from '../../utils/animations';

export default function Certifications() {
  const { isDark } = useTheme();

  return (
    <Container id="certifications">
      <SectionHeader title="Certifications" subtitle="Professional certifications and courses that validate my skills." />
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certifications.map((cert) => (
          <motion.div key={cert.id} variants={staggerItem} whileHover={hoverElevation}
            className={`group p-6 rounded-2xl border transition-all ${isDark ? 'bg-cosmic-card/60 border-cosmic-border hover:border-cosmic-border-light' : 'bg-light-card border-light-border hover:shadow-xl'}`}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110" style={{ backgroundColor: `${cert.color}15`, color: cert.color }}>
              <Award size={28} />
            </div>
            <h3 className={`text-sm font-bold mb-3 leading-snug ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{cert.title}</h3>
            <div className="space-y-2 mb-5">
              <p className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}><Building2 size={12} />{cert.organization}</p>
              <p className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}><Calendar size={12} />{cert.date}</p>
            </div>
            <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-accent-primary hover:text-accent-primary-hover transition-colors">
              <ExternalLink size={12} /> View Certificate
            </a>
          </motion.div>
        ))}
      </motion.div>
    </Container>
  );
}
