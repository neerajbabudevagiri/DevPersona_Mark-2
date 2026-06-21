import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { profile } from '../../data/profile';
import { skillCategories } from '../../data/skills';
import { projects } from '../../data/projects';
import { education } from '../../data/education';
import { experience } from '../../data/experience';
import { socials, contactInfo } from '../../data/socials';

interface Line { type: 'input' | 'output'; content: string }

const commandOutputs: Record<string, () => string> = {
  help: () => `Available commands:
  help        - Show this help message
  about       - About me
  skills      - My technical skills
  projects    - My projects
  education   - My education
  experience  - My work experience
  contact     - Contact information
  resume      - Download resume
  clear       - Clear terminal`,
  about: () => `${profile.name}
${profile.title}

${profile.summary[0]}`,
  skills: () => skillCategories.map((c) => `[${c.title}] ${c.skills.map((s) => s.name).join(', ')}`).join('\n'),
  projects: () => projects.map((p) => `▸ ${p.title} — ${p.description.slice(0, 80)}...`).join('\n'),
  education: () => education.map((e) => `▸ ${e.institution} | ${e.degree} | ${e.grade} ${e.gradeLabel}`).join('\n'),
  experience: () => experience.map((e) => `▸ ${e.role} @ ${e.company} (${e.duration})`).join('\n'),
  contact: () => `Email: ${contactInfo.email}\nPhone: ${contactInfo.phone}\nLocation: ${contactInfo.location}\n${socials.map((s) => `${s.label}: ${s.url}`).join('\n')}`,
  resume: () => `Downloading resume... Visit: ${profile.resumeUrl}`,
};

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'output', content: `Welcome to Neeraj's Terminal Portfolio v1.0.0` },
    { type: 'output', content: 'Type "help" to see available commands.\n' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: Line[] = [...lines, { type: 'input', content: cmd }];

    if (trimmed === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const handler = commandOutputs[trimmed];
    if (handler) {
      newLines.push({ type: 'output', content: handler() });
    } else if (trimmed) {
      newLines.push({ type: 'output', content: `Command not found: ${trimmed}. Type "help" for available commands.` });
    }
    setLines(newLines);
    setInput('');
  };

  return (
    <Container id="terminal">
      <SectionHeader title="Terminal" subtitle="Explore my portfolio through a command-line interface." />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="max-w-3xl mx-auto rounded-2xl overflow-hidden border border-cosmic-border shadow-2xl"
        onClick={() => inputRef.current?.focus()}>
        {/* Title Bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a2e] border-b border-cosmic-border">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-xs text-text-muted font-mono ml-2">neeraj@portfolio:~</span>
        </div>

        {/* Terminal Body */}
        <div className="bg-[#0d0d1a] p-4 h-[400px] overflow-y-auto font-mono text-sm">
          {lines.map((line, i) => (
            <div key={i} className="mb-1">
              {line.type === 'input' ? (
                <div className="flex gap-2">
                  <span className="text-accent-green">neeraj@portfolio:~$</span>
                  <span className="text-text-primary">{line.content}</span>
                </div>
              ) : (
                <pre className="text-text-secondary whitespace-pre-wrap">{line.content}</pre>
              )}
            </div>
          ))}

          {/* Input Line */}
          <div className="flex gap-2 items-center">
            <span className="text-accent-green">neeraj@portfolio:~$</span>
            <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCommand(input)}
              className="flex-1 bg-transparent text-text-primary outline-none caret-accent-green"
              autoFocus spellCheck={false} />
          </div>
          <div ref={bottomRef} />
        </div>
      </motion.div>
    </Container>
  );
}
