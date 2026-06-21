import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Code2, Layout, Server, Brain, Database, Wrench } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { skillCategories, radarData } from '../../data/skills';
import { useTheme } from '../../hooks/useTheme';
import { staggerContainer, staggerItem } from '../../utils/animations';

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 size={20} />, Layout: <Layout size={20} />, Server: <Server size={20} />,
  Brain: <Brain size={20} />, Database: <Database size={20} />, Wrench: <Wrench size={20} />,
};

export default function Skills() {
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter((c) => c.id === activeCategory);

  const searchFiltered = searchQuery
    ? filtered.map((cat) => ({ ...cat, skills: cat.skills.filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase())) })).filter((c) => c.skills.length > 0)
    : filtered;

  return (
    <Container id="skills">
      <SectionHeader title="Skills" subtitle="Technologies and tools I work with to build great software." />

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
        <div className={`relative flex-1 w-full sm:max-w-xs ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search skills..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors ${isDark ? 'bg-cosmic-card border-cosmic-border text-text-primary placeholder:text-text-muted focus:border-accent-primary' : 'bg-light-card border-light-border text-light-text placeholder:text-light-text-muted focus:border-accent-primary'}`} />
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === 'all' ? 'bg-accent-primary text-white' : isDark ? 'bg-cosmic-card text-text-secondary hover:text-text-primary' : 'bg-light-secondary text-light-text-secondary hover:text-light-text'}`}>
            All
          </button>
          {skillCategories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === cat.id ? 'bg-accent-primary text-white' : isDark ? 'bg-cosmic-card text-text-secondary hover:text-text-primary' : 'bg-light-secondary text-light-text-secondary hover:text-light-text'}`}>
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Skill Cards */}
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {searchFiltered.map((category) => (
          <motion.div key={category.id} variants={staggerItem} whileHover={{ y: -6 }}
            className={`p-6 rounded-2xl border transition-all ${isDark ? 'bg-cosmic-card/60 border-cosmic-border hover:border-cosmic-border-light' : 'bg-light-card border-light-border hover:shadow-lg'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${category.color}15`, color: category.color }}>
                {iconMap[category.icon]}
              </div>
              <h3 className={`text-lg font-semibold ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{category.title}</h3>
            </div>
            <div className="space-y-4">
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className={`text-sm font-medium ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{skill.name}</span>
                    <span className="text-xs font-medium" style={{ color: category.color }}>{skill.level}%</span>
                  </div>
                  <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-cosmic-secondary' : 'bg-light-secondary'}`}>
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}
                      className="h-full rounded-full" style={{ backgroundColor: category.color }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Radar Chart */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        className={`max-w-2xl mx-auto p-8 rounded-2xl border ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border'}`}>
        <h3 className={`text-xl font-semibold text-center mb-6 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Skill Radar</h3>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid stroke={isDark ? '#1e293b' : '#e2e8f0'} />
            <PolarAngleAxis dataKey="subject" tick={{ fill: isDark ? '#94a3b8' : '#475569', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar name="Skills" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </motion.div>
    </Container>
  );
}
