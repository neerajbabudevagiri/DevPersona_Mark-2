import { motion } from 'framer-motion';
import { Cpu, Tv, Music, BookOpen, GitBranch, Puzzle } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { hobbies } from '../../data/hobbies';
import { useTheme } from '../../hooks/useTheme';
import { staggerContainer, staggerItem, hoverElevation } from '../../utils/animations';

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu size={28} />, Tv: <Tv size={28} />, Music: <Music size={28} />,
  BookOpen: <BookOpen size={28} />, GitBranch: <GitBranch size={28} />, Puzzle: <Puzzle size={28} />,
};

export default function Hobbies() {
  const { isDark } = useTheme();

  return (
    <Container id="hobbies">
      <SectionHeader title="Hobbies & Interests" subtitle="Beyond coding — things that inspire and energize me." />
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {hobbies.map((hobby) => (
          <motion.div key={hobby.id} variants={staggerItem} whileHover={hoverElevation}
            className={`group p-8 rounded-2xl border text-center transition-all ${isDark ? 'bg-cosmic-card/60 border-cosmic-border hover:border-cosmic-border-light' : 'bg-light-card border-light-border hover:shadow-xl'}`}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110 group-hover:rotate-6" style={{ backgroundColor: `${hobby.color}15`, color: hobby.color }}>
              {iconMap[hobby.icon]}
            </div>
            <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{hobby.title}</h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{hobby.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </Container>
  );
}
