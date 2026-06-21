export type TimelineCategory = 'Education' | 'Learning' | 'Project' | 'Internship' | 'Future';

export interface TimelineItem {
  id: number;
  year: string;
  title: string;
  description: string;
  details?: string[];
  category: TimelineCategory;
  icon?: string;
  imageUrl?: string; // Added to support custom logos
  color: string;
}

export const timeline: TimelineItem[] = [
  {
    id: 1,
    year: '2021',
    title: 'School Graduation',
    description: 'Graduated from Montfort High School with excellent academic standing.',
    details: [
      'Passed 10th standard with 99.3%',
      'Well learnt three languages: Telugu, Hindi, English',
      'Developed a strong interest in History, Civics, and Social Studies',
      'Built a strong foundation in mathematics and sciences'
    ],
    category: 'Education',
    icon: '🏫',
    color: '#8B5CF6',
  },
  {
    id: 2,
    year: '2023',
    title: '12th Graduation',
    description: 'Completed Intermediate (MPC) from Vignan Co-operative Junior College.',
    details: [
      'Graduated with 98%',
      'Cracked competitive exams including VIT entrance exam, Amrita Entrance, etc.',
      'Achieved 1147 Rank in EAPCET',
      'Secured 9202 (Open Category) & 1257 (Gen-EWS) in JEE Mains',
      'Qualified in JEE Advanced'
    ],
    category: 'Education',
    icon: '🎓',
    color: '#8B5CF6',
  },
  {
    id: 3,
    year: '2023',
    title: 'Joined NIT Delhi',
    description: 'Started my B.Tech journey at the National Institute of Technology Delhi.',
    details: [
      'Enrolled in Computer Science and Engineering',
      'Currently maintaining a CGPA of 8.02'
    ],
    category: 'Education',
    icon: '🏛️',
    color: '#8B5CF6',
  },
  {
    id: 4,
    year: '2023',
    title: 'Started Programming Journey',
    description: 'Began learning the fundamentals of computer programming.',
    details: [
      'Learned C, JavaScript, and Python',
      'Started developing strong problem-solving skills'
    ],
    category: 'Learning',
    icon: '💻',
    color: '#10B981',
  },
  {
    id: 5,
    year: '2024',
    title: 'Started DSA',
    description: 'Dove deep into Data Structures and Algorithms to enhance logical thinking.',
    details: [
      'Practiced extensively on platforms like LeetCode',
      'Focused on algorithmic efficiency and competitive programming'
    ],
    category: 'Learning',
    icon: '🧠',
    color: '#10B981',
  },
  {
    id: 6,
    year: '2024',
    title: 'Started Full Stack Journey',
    description: 'Began exploring end-to-end web development.',
    details: [
      'Learned React, Node.js, and modern web architectures',
      'Started building responsive and dynamic interfaces'
    ],
    category: 'Learning',
    icon: '🌐',
    color: '#10B981',
  },
  {
    id: 7,
    year: '2024',
    title: 'Started Learning System Design',
    description: 'Studying distributed systems and scalable software architecture.',
    details: [
      'Learning about microservices, load balancing, and scalability',
      'Understanding enterprise-grade software patterns'
    ],
    category: 'Learning',
    icon: '📐',
    color: '#10B981',
  },
  {
    id: 8,
    year: '2025',
    title: 'Started Learning Databases',
    description: 'Expanded knowledge into data storage and retrieval systems.',
    details: [
      'Learned SQL language and MySQL database for relational data management',
      'Explored NoSQL (MongoDB) paradigms',
      'Learned database normalization and query optimization'
    ],
    category: 'Learning',
    icon: '🗄️',
    color: '#10B981',
  },
  {
    id: 9,
    year: '2025',
    title: 'Built Smart Parking System',
    description: 'Developed a Smart Parking bill payment system to optimize urban mobility.',
    details: [
      'Designed a real-time tracking and billing backend',
      'Integrated payment gateways for seamless user experience',
      'Optimized database queries for fast slot retrieval'
    ],
    category: 'Project',
    icon: '🚗',
    color: '#3B82F6',
  },
  {
    id: 10,
    year: '2025',
    title: 'Data Science Journey',
    description: 'Began exploring Data Science, Data Mining, and Machine Learning.',
    details: [
      'Learned statistical modeling and predictive analysis',
      'Engineered feature extraction pipelines for structured datasets',
      'Built and evaluated deep learning models for complex pattern recognition'
    ],
    category: 'Learning',
    icon: '📊',
    color: '#10B981',
  },
  {
    id: 11,
    year: '2025',
    title: 'Built Traffic Flow Optimizer',
    description: 'Developed an ML-based decision traffic system.',
    details: [
      'Implemented machine learning models to predict traffic congestion',
      'Suggested best lanes for users to optimize their traveling paths'
    ],
    category: 'Project',
    icon: '🚦',
    color: '#3B82F6',
  },
  {
    id: 12,
    year: '2025',
    title: 'Krutanic Internship',
    description: 'Completed a Full Stack Developer Internship at Krutanic.',
    details: [
      'Developed and maintained production-grade web applications',
      'Optimized frontend performance by 40%',
      'Implemented RESTful APIs and integrated third-party services'
    ],
    category: 'Internship',
    icon: '💼',
    color: '#F43F5E',
  },
  {
    id: 13,
    year: '2025',
    title: 'Built TalkBridge',
    description: 'Created a real-time translation and communication platform.',
    details: [
      'Engineered a scalable websocket architecture for low-latency live messaging',
      'Integrated advanced AI translation APIs to accurately bridge language barriers in real-time',
      'Designed an intuitive, responsive user interface to enhance cross-cultural communication'
    ],
    category: 'Project',
    icon: '💬',
    color: '#3B82F6',
  },
  {
    id: 14,
    year: '2026',
    title: 'Learnt Kotlin & Android UI',
    description: 'Expanded into mobile development for Android systems.',
    details: [
      'Mastered Kotlin fundamentals and Android Studio',
      'Learned mobile UI/UX designing and responsive layouts'
    ],
    category: 'Learning',
    icon: '📱',
    color: '#10B981',
  },
  {
    id: 15,
    year: '2026',
    title: 'Built Phylax',
    description: 'Developed a mobile file managing application for Android.',
    details: [
      'Built a secured file managing interface with proper platform-specific file locking system',
      'Engineered a continuous file share monitoring system'
    ],
    category: 'Project',
    imageUrl: '/phylax_logo.png', // Assuming user saves the logo here
    color: '#3B82F6',
  },
  {
    id: 16,
    year: '2026',
    title: 'Research Intern @ NIT Delhi CAO Lab',
    description: 'Worked as a Research Intern developing autonomous systems.',
    details: [
      'Developed the autonomous SLIDE drone architecture',
      'Designed solutions for GPS-denied environments',
      'Designed a dynamic architecture that enhances drone performance by adapting to environments (solving illumination problems, dynamic object interferences, 3D map modelling for navigation, lightweight processing system)'
    ],
    category: 'Internship',
    imageUrl: '/nit_delhi_logo.png', // Assuming user saves the logo here
    color: '#F43F5E',
  },
  {
    id: 17,
    year: '2027',
    title: 'Software Engineer & Data Scientist',
    description: 'Aspiring to become a full-fledged Software Developer and Data Scientist.',
    details: [
      'Aim to build products that impact millions of users',
      'Focus on combining robust software engineering with intelligent data models'
    ],
    category: 'Future',
    icon: '🚀',
    color: '#F59E0B',
  },
];
