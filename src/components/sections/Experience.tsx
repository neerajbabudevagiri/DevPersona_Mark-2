import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { experience } from '../../data/experience';
import { useTheme } from '../../hooks/useTheme';

export default function Experience() {
  const { isDark } = useTheme();

  return (
    <Container id="experience">
      <SectionHeader title="Experience" subtitle="Professional experience that shaped my development skills." />
      <div className="max-w-4xl mx-auto">
        {experience.map((exp) => (
          <motion.div key={exp.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className={`relative p-8 rounded-2xl border ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border shadow-lg'}`}>
            <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ backgroundColor: exp.color }} />
            <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${exp.color}15`, color: exp.color }}>
                <Briefcase size={24} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                  <h3 className={`text-xl font-bold ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{exp.role}</h3>
                  <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-accent-primary/10 text-accent-primary">{exp.type}</span>
                </div>
                <p className="text-accent-primary font-semibold text-lg mb-2">{exp.company}</p>
                <div className="flex flex-wrap gap-4">
                  <span className={`flex items-center gap-1.5 text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}><Calendar size={14} />{exp.duration}</span>
                  <span className={`flex items-center gap-1.5 text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}><MapPin size={14} />{exp.location}</span>
                </div>
              </div>
            </div>
            <p className={`mb-6 leading-relaxed ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{exp.description}</p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className={`font-semibold mb-4 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Responsibilities</h4>
                <ul className="space-y-3">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className={`flex items-start gap-2 text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>
                      <CheckCircle2 size={16} className="text-accent-green flex-shrink-0 mt-0.5" />{r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className={`font-semibold mb-4 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Technologies</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className={`px-3 py-1.5 rounded-xl text-xs font-medium ${isDark ? 'bg-cosmic-secondary text-text-secondary' : 'bg-light-secondary text-light-text-secondary'}`}>{tech}</span>
                  ))}
                </div>
                <h4 className={`font-semibold mb-4 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Achievements</h4>
                <ul className="space-y-2">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className={`flex items-start gap-2 text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>
                      <span className="text-accent-amber">⭐</span>{a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  );
}
