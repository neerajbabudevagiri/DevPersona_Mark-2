import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Calendar } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { education } from '../../data/education';
import { useTheme } from '../../hooks/useTheme';
import { staggerContainer, staggerItem, hoverElevation } from '../../utils/animations';

export default function Education() {
  const { isDark } = useTheme();

  return (
    <Container id="education">
      <SectionHeader title="Education" subtitle="My academic journey — building a strong foundation in Computer Science." />
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mx-auto space-y-6">
        {education.map((edu, i) => (
          <div key={edu.id}>
            <motion.div variants={staggerItem} whileHover={hoverElevation}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${isDark ? 'bg-cosmic-card/60 border-cosmic-border hover:border-cosmic-border-light' : 'bg-light-card border-light-border hover:shadow-xl'}`}>
              <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ backgroundColor: edu.color }} />
              <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0" style={{ backgroundColor: `${edu.color}15` }}>{edu.icon}</div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{edu.institution}</h3>
                  <p className="text-accent-primary font-medium mb-3">{edu.degree}{edu.field ? ` — ${edu.field}` : ''}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className={`flex items-center gap-1.5 text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}><Calendar size={14} />{edu.year}</span>
                    {edu.locationUrl ? (
                      <a href={edu.locationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium px-2.5 py-1 rounded-lg bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20 transition-colors">
                        <MapPin size={14} />{edu.location}
                      </a>
                    ) : (
                      <span className={`flex items-center gap-1.5 text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}><MapPin size={14} />{edu.location}</span>
                    )}
                  </div>
                  {edu.achievements && edu.achievements.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {edu.achievements.map((achievement, idx) => (
                        <li key={idx} className={`flex items-start gap-2 text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-accent-primary flex-shrink-0" />{achievement}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="flex-shrink-0 text-center">
                  <div className="text-3xl font-bold" style={{ color: edu.color }}>{edu.grade}</div>
                  <div className={`text-xs font-medium mt-1 ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}>{edu.gradeLabel}</div>
                </div>
              </div>
            </motion.div>
            {i < education.length - 1 && (
              <motion.div variants={staggerItem} className="flex justify-center py-2">
                <ArrowDown size={24} className={isDark ? 'text-cosmic-border-light' : 'text-light-border'} />
              </motion.div>
            )}
          </div>
        ))}
      </motion.div>
    </Container>
  );
}
