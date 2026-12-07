export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  fypRole: string;
  education: string;
  summary: string;
  responsibilities: string[];
  expertise: string[];
  image: string;
}

export const TEAM: TeamMember[] = [
  {
    id: 'syed-agha-shah-hussain',
    name: 'Syed Agha Shah Hussain',
    designation: 'Co-founder',
    fypRole: 'Team Leader & Developer',
    education:
      'BS Computer Science, Riphah International University, Islamabad',
    summary:
      'Leads the FYP development team and owns full-stack web application development and integration.',
    responsibilities: [
      'Team leadership',
      'Full-stack web application development',
      'Web application integration',
    ],
    expertise: [
      'Team Leadership',
      'Full-Stack Development',
      'System Integration',
    ],
    image: '/team/syed-agha-shah-hussain.png',
  },
  {
    id: 'muhammad-aamir',
    name: 'Muhammad Aamir',
    designation: 'Co-founder',
    fypRole: 'Developer',
    education:
      'BS Computer Science, Riphah International University, Islamabad',
    summary:
      'Designs and manages the project database and implements NLP techniques for research text processing.',
    responsibilities: [
      'Database design and implementation',
      'Database management',
      'Natural language processing for research data',
    ],
    expertise: [
      'Database Engineering',
      'Natural Language Processing',
      'Research Data',
    ],
    image: '/team/muhammad-aamir.png',
  },
  {
    id: 'abdullah-ahmed',
    name: 'Abdullah Ahmed',
    designation: 'Co-founder',
    fypRole: 'Developer',
    education:
      'BS Computer Science, Riphah International University, Islamabad',
    summary:
      'Collects required researcher and publication data and develops the mobile application and backend connection.',
    responsibilities: [
      'Researcher and publication data scraping',
      'Mobile application development',
      'Mobile-to-backend integration',
    ],
    expertise: [
      'Data Acquisition',
      'Mobile Development',
      'Backend Integration',
    ],
    image: '/team/abdullah-ahmed.png',
  },
];
