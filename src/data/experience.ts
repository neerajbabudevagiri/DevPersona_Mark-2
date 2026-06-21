export interface Experience {
  id: number;
  company: string;
  role: string;
  type: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  color: string;
}

export const experience: Experience[] = [
  {
    id: 1,
    company: 'NIT Delhi (CAO Lab)',
    role: 'Research Intern',
    type: 'Internship',
    duration: 'June 2026 – July 2026',
    location: 'New Delhi, India',
    description:
      'Worked as a Research Intern in the CAO Lab focusing on autonomous drone navigation in complex environments.',
    responsibilities: [
      'Developed an autonomous Drone architecture named SLIDE architecture',
      'Designed systems for drones to operate effectively in GPS-denied environments',
      'Designed a dynamic architecture that enhances drone performance by adapting to environments (solving illumination problems, dynamic object interferences, 3D map modelling for navigation, lightweight processing system)',
    ],
    technologies: [
      'Python',
      'ROS (Robot Operating System)',
      'Computer Vision',
      'Autonomous Navigation',
      'C++',
    ],
    achievements: [
      'Successfully conceptualized and developed the SLIDE architecture',
    ],
    color: '#8B5CF6',
  },
  {
    id: 2,
    company: 'Krutanic',
    role: 'Full Stack Developer Intern',
    type: 'Internship',
    duration: 'June 2025 – August 2025',
    location: 'Remote',
    description:
      'Worked as a Full Stack Developer intern, building production-grade web applications and contributing to core product features.',
    responsibilities: [
      'Developed and maintained full-stack web applications using React and Node.js',
      'Implemented RESTful APIs and integrated third-party services',
      'Collaborated with senior developers on code reviews and architecture decisions',
      'Optimized frontend performance and improved page load times by 40%',
      'Wrote unit and integration tests to ensure code quality',
      'Participated in agile sprints and daily stand-ups',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'TypeScript',
      'Tailwind CSS',
      'Git',
      'REST APIs',
    ],
    achievements: [
      'Delivered 3 major features ahead of schedule',
      'Improved application performance by 40%',
      'Received excellent feedback from the engineering team',
      'Contributed to the company\'s internal component library',
    ],
    color: '#3B82F6',
  },
];
