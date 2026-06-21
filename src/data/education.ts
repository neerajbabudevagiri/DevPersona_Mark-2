export interface Education {
  id: number;
  institution: string;
  degree: string;
  field?: string;
  grade: string;
  gradeLabel: string;
  year: string;
  location: string;
  locationUrl?: string;
  achievements?: string[];
  icon: string;
  color: string;
}

export const education: Education[] = [
  {
    id: 1,
    institution: 'RK Model School',
    degree: 'Primary Education',
    grade: 'N/A',
    gradeLabel: 'Until 3rd Std',
    year: '2009 – 2014',
    location: 'Repalle, India',
    locationUrl: 'https://maps.app.goo.gl/sh1Pxa5TLhCuBvt26',
    icon: '🏫',
    color: '#8B5CF6',
  },
  {
    id: 2,
    institution: 'Montfort High School',
    degree: 'Secondary Education',
    grade: '99.3%',
    gradeLabel: 'Percentage',
    year: '2014 – 2021',
    location: 'Repalle, India',
    locationUrl: 'https://www.google.com/maps/search/Montfort+High+School,+Repalle',
    achievements: ['Completed until 10th standard'],
    icon: '🏫',
    color: '#F59E0B',
  },
  {
    id: 3,
    institution: 'Vignan Co-operative Junior College',
    degree: 'Intermediate (MPC)',
    grade: '98%',
    gradeLabel: 'Percentage',
    year: '2021 – 2023',
    location: 'Vadlamudi, India',
    locationUrl: 'https://www.google.com/maps/search/Vignan+Co-operative+Junior+College',
    achievements: [
      '12th standard',
      '1147 Rank in EAPCET',
      '9202 (Open Category) & 1257 (Gen-EWS) in JEE Mains',
      'Qualified in JEE Advanced',
    ],
    icon: '📚',
    color: '#10B981',
  },
  {
    id: 4,
    institution: 'National Institute of Technology Delhi',
    degree: 'B.Tech',
    field: 'Computer Science & Engineering',
    grade: '8.02',
    gradeLabel: 'CGPA',
    year: '2023 – 2027',
    location: 'New Delhi, India',
    locationUrl: 'https://www.google.com/maps/search/NIT+Delhi',
    achievements: ['Currently pursuing'],
    icon: '🎓',
    color: '#3B82F6',
  },
];
