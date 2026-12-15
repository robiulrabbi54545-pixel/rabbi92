export interface SkillHighlightItem {
  id: string;
  name: string;
  subtitle: string;
  iconKey: 'shield' | 'network' | 'bug' | 'terminal' | 'globe' | 'code';
  description: string;
}

export interface EducationMilestone {
  id: string;
  institution: string;
  location: string;
  credential: string;
  statusLabel: string;
  isHighlighted?: boolean;
  summary: string;
}

export interface FeaturedCredentialItem {
  id: string;
  category:
    | 'Cybersecurity'
    | 'Java Programming'
    | 'Generative AI'
    | 'AI Engineering';
  title: string;
  issuer: string;
  dateLabel: string;
  credentialId: string;
  shortDescription: string;
  technology: string;
  image: string;
  certificateImage: string;
  verifyUrl?: string;
  overview: string;
  highlights: string[];
}

export type ProjectPlaceholder = FeaturedCredentialItem;

export const PORTRAIT_IMAGE_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-03_at_3.02.59_PM_d7b5ba2b.jpeg';

export const PERSONAL_INFO = {
  fullName: 'Robiul Islam Rabbi',
  firstName: 'Robiul Islam',
  lastName: 'Rabbi',
  monogram: 'RR',
  age: 23,
  title: 'Cyber Security Specialist',
  degree: 'Bachelor of Technology (B.Tech)',
  shortDegree: 'B.Tech CSE',
  department: 'Computer Science and Engineering (CSE)',
  university: 'Lovely Professional University',
  expectedGraduation: 'Expected Graduation: December 2026',
  birthplace: 'Khulna, Bangladesh',
  currentLocation: 'Jalandhar, Punjab, India',
  heroIntro:
    "I'm a Computer Science and Engineering student at Lovely Professional University, passionate about cybersecurity, digital technologies, and building a safer digital world.",
  aboutParagraphs: [
    "I'm Robiul Islam Rabbi, a Computer Science and Engineering student at Lovely Professional University. Originally from Khulna, Bangladesh, I currently live in Jalandhar, Punjab, India.",
    'I am passionate about cybersecurity, technology, and digital security. I continuously explore new technologies and work toward developing my knowledge and professional skills.',
    'My goal is to become a skilled cybersecurity professional and contribute to a safer digital environment.',
  ],
  socials: {
    linkedin: 'https://www.linkedin.com/in/rirabbi92',
    facebook: 'https://www.facebook.com/share/1CgkNDztBo/?mibextid=wwXIfr',
    instagram:
      'https://www.instagram.com/rirabbi92?bqrl=YzNpbHh5dThwc3ht&utm_source=qr',
  },
};

export const TECHNICAL_SKILLS: SkillHighlightItem[] = [
  {
    id: 'cyber-security',
    name: 'Cyber Security',
    subtitle: 'Threat & Risk Defense',
    iconKey: 'shield',
    description:
      'Core security principles, defense-in-depth thinking, and digital asset protection.',
  },
  {
    id: 'network-security',
    name: 'Network Security',
    subtitle: 'Protocols & Traffic',
    iconKey: 'network',
    description:
      'TCP/IP fundamentals, network monitoring, packet inspection, and perimeter defense.',
  },
  {
    id: 'ethical-hacking',
    name: 'Ethical Hacking',
    subtitle: 'Vulnerability Discovery',
    iconKey: 'bug',
    description:
      'Reconnaissance, enumeration, and responsible security testing methodologies.',
  },
  {
    id: 'linux',
    name: 'Linux',
    subtitle: 'Systems & CLI',
    iconKey: 'terminal',
    description:
      'Command-line administration, permissions, bash workflows, and OS hardening.',
  },
  {
    id: 'web-security',
    name: 'Web Security',
    subtitle: 'Application Hardening',
    iconKey: 'globe',
    description:
      'Understanding OWASP risks, authentication boundaries, and secure web headers.',
  },
  {
    id: 'programming',
    name: 'Programming',
    subtitle: 'Automation & Logic',
    iconKey: 'code',
    description:
      'Building scripts, utilities, and structured web applications with modern code.',
  },
];

export const EDUCATION_TIMELINE: EducationMilestone[] = [
  {
    id: 'metro-police-line',
    institution: 'Metro Police Line High School',
    location: 'Khulna, Bangladesh',
    credential: 'School Education',
    statusLabel: 'Completed Foundation',
    summary:
      'Completed foundational schooling in Khulna, Bangladesh, building early curiosity in computing and analytical problem-solving.',
  },
  {
    id: 'khulna-public-college',
    institution: 'Khulna Public College',
    location: 'Khulna, Bangladesh',
    credential: 'College Education',
    statusLabel: 'Higher Secondary',
    summary:
      'Completed college education in Khulna, Bangladesh, strengthening mathematics, science, and technical discipline.',
  },
  {
    id: 'lpu-btech',
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    credential: 'B.Tech in Computer Science and Engineering',
    statusLabel: 'Expected Graduation: December 2026',
    isHighlighted: true,
    summary:
      'Pursuing Bachelor of Technology in Computer Science and Engineering (CSE), specializing in cybersecurity, networking, and secure systems.',
  },
];

export const FEATURED_PROJECTS: FeaturedCredentialItem[] = [
  {
    id: 'ibm-cybersecurity-essentials',
    category: 'Cybersecurity',
    title: 'Introduction to Cybersecurity Essentials',
    issuer: 'IBM · Coursera',
    dateLabel: 'Apr 27, 2024',
    credentialId: 'SLAWKY3LHZ9D',
    shortDescription:
      'Foundational cybersecurity course authorized by IBM covering core threats, security controls, and cyber defense practices.',
    technology: 'Cyber Defense · Security Controls · IBM',
    image: '/src/assets/images/proj_cyber_audit_1797342992506.jpg',
    certificateImage: '/assets/certificates/cert_ibm_cybersecurity.png',
    verifyUrl: 'https://coursera.org/verify/SLAWKY3LHZ9D',
    overview:
      'Completed "Introduction to Cybersecurity Essentials", an online course authorized by IBM and offered through Coursera, establishing practical foundations in threat awareness and defensive cybersecurity concepts.',
    highlights: [
      'Authorized by IBM and verified through Coursera',
      'Issued on April 27, 2024 · ID: SLAWKY3LHZ9D',
      'Covers core cybersecurity threats, risk defense, and security fundamentals',
    ],
  },
  {
    id: 'techvanto-java-internship',
    category: 'Java Programming',
    title: '6-Week Live Internship in Java Programming',
    issuer: 'Techvanto Academy, New Delhi',
    dateLabel: "Jun 5 – Jul 20, 2026",
    credentialId: 'TA30JP2610046',
    shortDescription:
      'Completed 6-week live Java programming internship with an A grade based on overall performance and evaluation.',
    technology: 'Java · Object-Oriented Programming · Grade A',
    image: '/src/assets/images/proj_experiments_1797342995966.jpg',
    certificateImage: '/assets/certificates/cert_techvanto_java.png',
    overview:
      'Successfully completed a 6-Week Live Internship in Java Programming conducted by Techvanto Academy, New Delhi, earning an A grade based on overall performance and technical evaluation.',
    highlights: [
      'Conducted by Techvanto Academy, New Delhi (ISO 9001:2015 Certified)',
      "Duration: 5th June'26 – 20th July'26 · Reg. ID: TA30JP2610046",
      'Awarded Grade A based on overall performance and evaluation',
    ],
  },
  {
    id: 'vanderbilt-generative-ai-primer',
    category: 'Generative AI',
    title: 'Generative AI Primer',
    issuer: 'Vanderbilt University · Coursera',
    dateLabel: 'Feb 21, 2024',
    credentialId: '8JLWLMWWHU6R',
    shortDescription:
      'University-authorized course exploring how generative AI models reason, synthesize outputs, and fit modern workflows.',
    technology: 'Generative AI · LLMs · Vanderbilt University',
    image: '/src/assets/images/proj_network_sec_1797342993079.jpg',
    certificateImage: '/assets/certificates/cert_vanderbilt_genai.png',
    verifyUrl: 'https://coursera.org/verify/8JLWLMWWHU6R',
    overview:
      'Completed "Generative AI Primer", authorized by Vanderbilt University (Department of Computer Science) and offered through Coursera, focused on practical foundations and responsible application of generative AI.',
    highlights: [
      'Authorized by Vanderbilt University · Instructor: Dr. Jules White',
      'Issued on February 21, 2024 · ID: 8JLWLMWWHU6R',
      'Focuses on generative AI capabilities, structured reasoning, and workflow adoption',
    ],
  },
  {
    id: 'vanderbilt-prompt-engineering',
    category: 'AI Engineering',
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Vanderbilt University · Coursera',
    dateLabel: 'Feb 5, 2024',
    credentialId: 'BLZFQ4EJKWGK',
    shortDescription:
      'Applied prompt architecture and pattern design for reliable problem-solving, code reasoning, and AI automation.',
    technology: 'Prompt Patterns · AI Workflows · Vanderbilt',
    image: '/src/assets/images/proj_web_dev_1797342992011.jpg',
    certificateImage: '/assets/certificates/cert_vanderbilt_prompt.png',
    verifyUrl: 'https://coursera.org/verify/BLZFQ4EJKWGK',
    overview:
      'Completed "Prompt Engineering for ChatGPT", authorized by Vanderbilt University and offered through Coursera, covering structured prompt patterns to steer large language models accurately.',
    highlights: [
      'Authorized by Vanderbilt University · Instructor: Dr. Jules White',
      'Issued on February 5, 2024 · ID: BLZFQ4EJKWGK',
      'Applies reusable prompt patterns for technical analysis and productivity',
    ],
  },
];

