export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  techStack: string[];
  features: string[];
  category: string[];
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
  status: 'completed' | 'in-progress' | 'planned';
}

export const projectCategories = [
  'All',
  'AI',
  'Machine Learning',
  'Software',
  'Web',
  'Mobile',
];

export const projects: Project[] = [
  {
    id: 'phylax',
    title: 'Phylax',
    description:
      'An AI-powered cybersecurity toolkit for real-time threat detection, vulnerability scanning, and security analysis.',
    longDescription:
      'Phylax is a comprehensive cybersecurity platform that leverages artificial intelligence to provide real-time threat detection and automated vulnerability assessment. The system uses machine learning models to analyze network traffic patterns, detect anomalies, and provide actionable security insights. Built with a microservices architecture, Phylax features a modern dashboard for monitoring security events, automated report generation, and integration with popular SIEM tools.',
    image: '/projects/phylax.png',
    techStack: [
      'Python',
      'React',
      'TensorFlow',
      'FastAPI',
      'Docker',
      'PostgreSQL',
      'Redis',
      'WebSocket',
    ],
    features: [
      'Real-time threat detection using ML models',
      'Automated vulnerability scanning',
      'Network traffic analysis dashboard',
      'Anomaly detection with alerts',
      'Comprehensive security reports',
      'REST API for integrations',
    ],
    category: ['AI', 'Software', 'Web'],
    githubUrl: 'https://github.com/neerajbabu',
    demoUrl: '#',
    featured: true,
    status: 'in-progress',
  },
  {
    id: 'talkbridge',
    title: 'TalkBridge',
    description:
      'A real-time translation and communication platform that bridges language barriers for seamless global conversations.',
    longDescription:
      'TalkBridge is a real-time communication platform designed to break language barriers. It uses advanced NLP models for instant translation, supports multiple languages, and provides features like voice-to-text, text-to-speech, and collaborative chat rooms. The platform uses WebSocket for real-time communication and includes a modern, intuitive UI built with React.',
    image: '/projects/talkbridge.png',
    techStack: [
      'React',
      'Node.js',
      'Socket.io',
      'Python',
      'NLP',
      'WebRTC',
      'MongoDB',
      'Express',
    ],
    features: [
      'Real-time language translation',
      'Voice-to-text and text-to-speech',
      'Multi-language support',
      'Collaborative chat rooms',
      'Audio/Video calling with translation',
      'Message history and search',
    ],
    category: ['AI', 'Web', 'Software'],
    githubUrl: 'https://github.com/neerajbabu',
    featured: false,
    status: 'completed',
  },
  {
    id: 'traffic-flow-optimizer',
    title: 'Traffic Flow Optimizer',
    description:
      'An AI-powered traffic management system using reinforcement learning and computer vision for smart city optimization.',
    longDescription:
      'The Traffic Flow Optimizer uses computer vision and reinforcement learning to optimize traffic signal timings based on real-time vehicle density. The system processes CCTV camera feeds to detect and count vehicles, then uses a deep Q-learning agent to determine optimal signal durations. This approach reduced average wait times by 35% in simulation environments.',
    image: '/projects/traffic.png',
    techStack: [
      'Python',
      'OpenCV',
      'TensorFlow',
      'YOLO',
      'Flask',
      'NumPy',
      'Matplotlib',
    ],
    features: [
      'Real-time vehicle detection using YOLO',
      'Reinforcement learning signal optimization',
      'Traffic density heatmap visualization',
      'Simulation environment for testing',
      '35% reduction in average wait time',
      'Scalable multi-intersection support',
    ],
    category: ['AI', 'Machine Learning'],
    githubUrl: 'https://github.com/neerajbabu',
    featured: false,
    status: 'completed',
  },
  {
    id: 'parking-payment',
    title: 'Parking Payment System',
    description:
      'A smart parking management system with automated payment processing, slot booking, and real-time availability tracking.',
    longDescription:
      'A full-stack parking management solution that digitizes the parking experience. Features include real-time slot availability, online booking and payment processing, QR code-based entry/exit, and an admin dashboard for managing parking facilities. Built with modern web technologies and a focus on user experience.',
    image: '/projects/parking.png',
    techStack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Stripe',
      'QR Code',
      'Tailwind CSS',
    ],
    features: [
      'Real-time slot availability tracking',
      'Online booking and payment',
      'QR code entry/exit system',
      'Admin management dashboard',
      'Revenue analytics and reports',
      'Mobile-responsive design',
    ],
    category: ['Web', 'Software'],
    githubUrl: 'https://github.com/neerajbabu',
    featured: false,
    status: 'completed',
  },
];
