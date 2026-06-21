export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;
  color: string;
}

export const socials: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:neerajdevagiri.official@gmail.com',
    icon: 'Mail',
    color: '#3B82F6',
  },
  {
    id: 'phone',
    label: 'Phone',
    url: 'tel:+916305223586',
    icon: 'Phone',
    color: '#10B981',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/neerajbabudevagiri',
    icon: 'Code2',
    color: '#FFFFFF',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/devagiri-neeraj-babu-512634343',
    icon: 'Briefcase',
    color: '#0A66C2',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    url: 'https://leetcode.com/u/Devagiri_Neeraj_Babu/',
    icon: 'Code',
    color: '#F59E0B',
  },
];

export const contactInfo = {
  email: 'neerajdevagiri.official@gmail.com',
  phone: '+91 6305223586, +91 8019149242',
  location: 'NIT Delhi',
  locationUrl: 'https://www.google.com/maps/search/NIT+Delhi',
};
