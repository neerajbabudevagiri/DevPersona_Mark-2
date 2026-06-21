export interface Certification {
  id: number;
  title: string;
  organization: string;
  date: string;
  image: string;
  credentialUrl: string;
  color: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'Machine Learning Specialization',
    organization: 'Stanford Online (Coursera)',
    date: 'January 2025',
    image: '/certs/ml-cert.png',
    credentialUrl: '#',
    color: '#3B82F6',
  },
  {
    id: 2,
    title: 'Full Stack Web Development',
    organization: 'freeCodeCamp',
    date: 'March 2025',
    image: '/certs/fullstack-cert.png',
    credentialUrl: '#',
    color: '#10B981',
  },
  {
    id: 3,
    title: 'Python for Data Science',
    organization: 'IBM (Coursera)',
    date: 'November 2024',
    image: '/certs/python-cert.png',
    credentialUrl: '#',
    color: '#F59E0B',
  },
  {
    id: 4,
    title: 'Cloud Computing Fundamentals',
    organization: 'Google Cloud',
    date: 'February 2025',
    image: '/certs/cloud-cert.png',
    credentialUrl: '#',
    color: '#8B5CF6',
  },
];
