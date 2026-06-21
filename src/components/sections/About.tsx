import { motion } from 'framer-motion';
import { Target, Sparkles, Heart, Compass } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { profile } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';
import { staggerContainer, staggerItem, hoverElevation } from '../../utils/animations';

export default function About() {
  const { isDark } = useTheme();

  const cards = [
    {
      icon: <Sparkles size={24} />,
      title: 'Who I Am',
      content: profile.summary[0],
      color: '#3B82F6',
    },
    {
      icon: <Target size={24} />,
      title: 'What I Do',
      content: profile.summary[1],
      color: '#22D3EE',
    },
    {
      icon: <Heart size={24} />,
      title: 'My Philosophy',
      content: profile.summary[2],
      color: '#8B5CF6',
    },
  ];

  return (
    <Container id="about">
      <SectionHeader
        title="About Me"
        subtitle="A passionate developer driven by curiosity and the desire to build meaningful software."
      />

      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={`max-w-4xl mx-auto text-center mb-16 text-lg leading-relaxed ${
          isDark ? 'text-text-secondary' : 'text-light-text-secondary'
        }`}
      >
        {profile.about.introduction}
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6 mb-16"
      >
        {cards.map((card, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            whileHover={hoverElevation}
            className={`group p-8 rounded-2xl border transition-all duration-300 ${
              isDark
                ? 'bg-cosmic-card/50 border-cosmic-border hover:border-cosmic-border-light'
                : 'bg-light-card border-light-border hover:shadow-lg'
            }`}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
              style={{
                background: `${card.color}15`,
                color: card.color,
              }}
            >
              {card.icon}
            </div>
            <h3
              className={`text-xl font-semibold mb-3 ${
                isDark ? 'text-text-primary' : 'text-light-text'
              }`}
            >
              {card.title}
            </h3>
            <p
              className={`leading-relaxed ${
                isDark ? 'text-text-secondary' : 'text-light-text-secondary'
              }`}
            >
              {card.content}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Interests & Career Goals */}
      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`p-8 rounded-2xl border ${
            isDark
              ? 'bg-cosmic-card/50 border-cosmic-border'
              : 'bg-light-card border-light-border'
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-secondary/10 text-accent-secondary flex items-center justify-center">
              <Compass size={20} />
            </div>
            <h3
              className={`text-xl font-semibold ${
                isDark ? 'text-text-primary' : 'text-light-text'
              }`}
            >
              Interests
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {profile.about.interests.map((interest, i) => (
              <span
                key={i}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isDark
                    ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                    : 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                }`}
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`p-8 rounded-2xl border ${
            isDark
              ? 'bg-cosmic-card/50 border-cosmic-border'
              : 'bg-light-card border-light-border'
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-nebula/10 text-accent-nebula flex items-center justify-center">
              <Target size={20} />
            </div>
            <h3
              className={`text-xl font-semibold ${
                isDark ? 'text-text-primary' : 'text-light-text'
              }`}
            >
              Career Goals
            </h3>
          </div>
          <ul className="space-y-3">
            {profile.about.careerGoals.map((goal, i) => (
              <li
                key={i}
                className={`flex items-start gap-3 ${
                  isDark ? 'text-text-secondary' : 'text-light-text-secondary'
                }`}
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-nebula flex-shrink-0" />
                {goal}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Container>
  );
}
