import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, Code2, Star, X } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { projects, projectCategories } from '../../data/projects';
import type { Project } from '../../data/projects';
import { useTheme } from '../../hooks/useTheme';
import { staggerContainer, staggerItem } from '../../utils/animations';

export default function Projects() {
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = projects
    .filter((p) => activeCategory === 'All' || p.category.includes(activeCategory))
    .filter((p) => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));

  const featured = projects.find((p) => p.featured);

  return (
    <Container id="projects">
      <SectionHeader title="Projects" subtitle="A showcase of my best work — from AI systems to full-stack applications." />

      {/* Featured Project */}
      {featured && (
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className={`mb-12 p-8 rounded-2xl border relative overflow-hidden cursor-pointer ${isDark ? 'bg-cosmic-card/60 border-accent-primary/30' : 'bg-light-card border-accent-primary/30 shadow-lg'}`}
          onClick={() => setSelectedProject(featured)}>
          <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-accent-primary/10 text-accent-primary text-xs font-bold">
            <Star size={12} /> Featured
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            <div className={`w-full md:w-80 h-48 rounded-xl flex items-center justify-center text-6xl ${isDark ? 'bg-cosmic-secondary' : 'bg-light-secondary'}`}>🛡️</div>
            <div className="flex-1">
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{featured.title}</h3>
              <p className={`mb-4 leading-relaxed ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{featured.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {featured.techStack.slice(0, 5).map((tech) => (
                  <span key={tech} className={`px-3 py-1 rounded-lg text-xs font-medium ${isDark ? 'bg-accent-primary/10 text-accent-primary' : 'bg-accent-primary/10 text-accent-primary'}`}>{tech}</span>
                ))}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${featured.status === 'in-progress' ? 'bg-accent-amber/10 text-accent-amber' : 'bg-accent-green/10 text-accent-green'}`}>
                {featured.status === 'in-progress' ? '🚧 In Progress' : '✅ Completed'}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
        <div className={`relative flex-1 w-full sm:max-w-xs`}>
          <Search size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`} />
          <input type="text" placeholder="Search projects..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm ${isDark ? 'bg-cosmic-card border-cosmic-border text-text-primary placeholder:text-text-muted focus:border-accent-primary' : 'bg-light-card border-light-border text-light-text placeholder:text-light-text-muted focus:border-accent-primary'}`} />
        </div>
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === cat ? 'bg-accent-primary text-white' : isDark ? 'bg-cosmic-card text-text-secondary hover:text-text-primary' : 'bg-light-secondary text-light-text-secondary hover:text-light-text'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-6">
        {filtered.map((project) => (
          <motion.div key={project.id} variants={staggerItem} whileHover={{ y: -6 }}
            onClick={() => setSelectedProject(project)}
            className={`group cursor-pointer rounded-2xl border overflow-hidden transition-all ${isDark ? 'bg-cosmic-card/60 border-cosmic-border hover:border-cosmic-border-light' : 'bg-light-card border-light-border hover:shadow-xl'}`}>
            <div className={`h-48 flex items-center justify-center text-5xl ${isDark ? 'bg-cosmic-secondary' : 'bg-light-secondary'}`}>
              {project.id === 'phylax' ? '🛡️' : project.id === 'talkbridge' ? '🌐' : project.id === 'traffic-flow-optimizer' ? '🚦' : '🅿️'}
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-lg font-bold ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{project.title}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${project.status === 'in-progress' ? 'bg-accent-amber/10 text-accent-amber' : 'bg-accent-green/10 text-accent-green'}`}>
                  {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                </span>
              </div>
              <p className={`text-sm mb-4 line-clamp-2 ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${isDark ? 'bg-cosmic-secondary text-text-secondary' : 'bg-light-secondary text-light-text-secondary'}`}>{tech}</span>
                ))}
                {project.techStack.length > 4 && <span className={`px-2.5 py-1 rounded-lg text-xs ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}>+{project.techStack.length - 4}</span>}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border p-8 ${isDark ? 'bg-cosmic-card border-cosmic-border' : 'bg-light-card border-light-border'}`}
              onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelectedProject(null)} className={`absolute top-4 right-4 p-2 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-text-secondary' : 'hover:bg-black/10 text-light-text-secondary'}`}>
                <X size={20} />
              </button>
              <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>{selectedProject.title}</h2>
              <p className={`mb-6 leading-relaxed ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>{selectedProject.longDescription}</p>
              <h4 className={`font-semibold mb-3 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Tech Stack</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1.5 rounded-xl text-sm font-medium bg-accent-primary/10 text-accent-primary">{tech}</span>
                ))}
              </div>
              <h4 className={`font-semibold mb-3 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Key Features</h4>
              <ul className={`space-y-2 mb-6 ${isDark ? 'text-text-secondary' : 'text-light-text-secondary'}`}>
                {selectedProject.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-primary flex-shrink-0" />{f}</li>
                ))}
              </ul>
              <div className="flex gap-3">
                <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-accent-primary to-accent-nebula text-white">
                  <Code2 size={16} /> GitHub
                </a>
                {selectedProject.demoUrl && (
                  <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border ${isDark ? 'border-cosmic-border-light text-text-primary hover:bg-white/5' : 'border-light-border text-light-text hover:bg-black/5'}`}>
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  );
}
