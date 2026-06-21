import { motion } from 'framer-motion';
import { GitBranch, Star, GitFork, ExternalLink } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { useTheme } from '../../hooks/useTheme';
import { staggerContainer, staggerItem } from '../../utils/animations';

const stats = [
  { label: 'Repositories', value: '25+', color: '#3B82F6' },
  { label: 'Contributions', value: '200+', color: '#10B981' },
  { label: 'Stars', value: '15+', color: '#F59E0B' },
  { label: 'Followers', value: '10+', color: '#8B5CF6' },
];

const repos = [
  { name: 'Phylax', desc: 'AI-powered cybersecurity toolkit', lang: 'Python', langColor: '#3572A5', stars: 5, forks: 2 },
  { name: 'TalkBridge', desc: 'Real-time translation platform', lang: 'TypeScript', langColor: '#3178C6', stars: 3, forks: 1 },
  { name: 'Traffic-Flow-Optimizer', desc: 'ML-based traffic optimization', lang: 'Python', langColor: '#3572A5', stars: 4, forks: 2 },
  { name: 'Portfolio', desc: 'Personal portfolio website', lang: 'TypeScript', langColor: '#3178C6', stars: 2, forks: 0 },
];

const languages = [
  { name: 'Python', percent: 35, color: '#3572A5' },
  { name: 'TypeScript', percent: 25, color: '#3178C6' },
  { name: 'JavaScript', percent: 20, color: '#F7DF1E' },
  { name: 'C++', percent: 12, color: '#F34B7D' },
  { name: 'Other', percent: 8, color: '#64748B' },
];

// Generate placeholder heatmap
const heatmapData = Array.from({ length: 52 }, () => Array.from({ length: 7 }, () => Math.random()));

export default function GitHub() {
  const { isDark } = useTheme();

  const getHeatColor = (val: number) => {
    if (val < 0.15) return isDark ? '#0B1120' : '#ebedf0';
    if (val < 0.35) return '#0e4429';
    if (val < 0.6) return '#006d32';
    if (val < 0.8) return '#26a641';
    return '#39d353';
  };

  return (
    <Container id="github">
      <SectionHeader title="GitHub" subtitle="My open source contributions and coding activity." />

      {/* Stats */}
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={staggerItem}
            className={`p-6 rounded-2xl border text-center ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border'}`}>
            <div className="text-3xl font-bold mb-1" style={{ color: stat.color }}>{stat.value}</div>
            <div className={`text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Contribution Heatmap */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className={`p-6 rounded-2xl border mb-12 overflow-x-auto ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Contribution Activity</h3>
        <div className="flex gap-[3px] min-w-[700px]">
          {heatmapData.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) => (
                <div key={di} className="w-[11px] h-[11px] rounded-sm" style={{ backgroundColor: getHeatColor(day) }} />
              ))}
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Repos */}
        <div className="md:col-span-2">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 gap-4">
            {repos.map((repo) => (
              <motion.div key={repo.name} variants={staggerItem} whileHover={{ y: -4 }}
                className={`p-5 rounded-2xl border transition-all ${isDark ? 'bg-cosmic-card/60 border-cosmic-border hover:border-cosmic-border-light' : 'bg-light-card border-light-border hover:shadow-lg'}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <GitBranch size={16} className="text-accent-primary" />
                    <h4 className={`font-semibold text-sm ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{repo.name}</h4>
                  </div>
                  <ExternalLink size={14} className={isDark ? 'text-text-muted' : 'text-light-text-muted'} />
                </div>
                <p className={`text-xs mb-3 ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{repo.desc}</p>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{ backgroundColor: repo.langColor }} /><span className={`text-xs ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}>{repo.lang}</span></span>
                  <span className={`flex items-center gap-1 text-xs ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}><Star size={12} />{repo.stars}</span>
                  <span className={`flex items-center gap-1 text-xs ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}><GitFork size={12} />{repo.forks}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Languages */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className={`p-6 rounded-2xl border ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border'}`}>
          <h3 className={`text-lg font-semibold mb-6 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Languages</h3>
          <div className="h-3 rounded-full overflow-hidden flex mb-6">
            {languages.map((lang) => (
              <div key={lang.name} style={{ width: `${lang.percent}%`, backgroundColor: lang.color }} />
            ))}
          </div>
          <div className="space-y-3">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span className={`text-sm ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{lang.name}</span>
                </span>
                <span className={`text-sm font-medium ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}>{lang.percent}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Container>
  );
}
