export interface Hobby {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const hobbies: Hobby[] = [
  {
    id: 1,
    title: 'Technology',
    description:
      'Exploring cutting-edge tech, building side projects, and staying updated with the latest in software engineering.',
    icon: 'Cpu',
    color: '#3B82F6',
  },
  {
    id: 2,
    title: 'Anime',
    description:
      'Avid anime enthusiast — from Naruto to Attack on Titan. Appreciating the art of storytelling and animation.',
    icon: 'Tv',
    color: '#F43F5E',
  },
  {
    id: 3,
    title: 'Music',
    description:
      'Listening to a wide range of music genres while coding. Music fuels creativity and focus.',
    icon: 'Music',
    color: '#8B5CF6',
  },
  {
    id: 4,
    title: 'Reading',
    description:
      'Reading technical blogs, research papers, and books on software architecture and system design.',
    icon: 'BookOpen',
    color: '#10B981',
  },
  {
    id: 5,
    title: 'Open Source',
    description:
      'Contributing to open source projects and learning from the global developer community.',
    icon: 'GitBranch',
    color: '#F59E0B',
  },
  {
    id: 6,
    title: 'Problem Solving',
    description:
      'Solving competitive programming problems on LeetCode and Codeforces. Sharpening algorithmic thinking.',
    icon: 'Puzzle',
    color: '#22D3EE',
  },
];
