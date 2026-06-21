export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    color: '#3B82F6',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'C++', level: 85 },
      { name: 'C', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'JavaScript', level: 85 },
      { name: 'TypeScript', level: 80 },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    color: '#22D3EE',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Next.js', level: 75 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Framer Motion', level: 75 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    color: '#10B981',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'Flask', level: 75 },
      { name: 'REST APIs', level: 85 },
      { name: 'Socket.io', level: 70 },
      { name: 'FastAPI', level: 70 },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    icon: 'Brain',
    color: '#8B5CF6',
    skills: [
      { name: 'TensorFlow', level: 75 },
      { name: 'PyTorch', level: 70 },
      { name: 'Scikit-learn', level: 80 },
      { name: 'OpenCV', level: 75 },
      { name: 'NLP', level: 70 },
      { name: 'Deep Learning', level: 72 },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    color: '#F59E0B',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'MySQL', level: 75 },
      { name: 'Redis', level: 65 },
      { name: 'Firebase', level: 70 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    color: '#F43F5E',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 70 },
      { name: 'Linux', level: 80 },
      { name: 'VS Code', level: 95 },
      { name: 'Postman', level: 85 },
      { name: 'Figma', level: 65 },
    ],
  },
];

export const radarData = [
  { subject: 'Frontend', value: 85, fullMark: 100 },
  { subject: 'Backend', value: 78, fullMark: 100 },
  { subject: 'DSA', value: 80, fullMark: 100 },
  { subject: 'Machine Learning', value: 73, fullMark: 100 },
  { subject: 'Databases', value: 75, fullMark: 100 },
  { subject: 'Problem Solving', value: 82, fullMark: 100 },
];
