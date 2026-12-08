/**
 * CENTRALIZED EDITABLE PORTFOLIO DATA — SUSHRITHA PIPPARA
 * ---------------------------------------------------------------------------
 * Update any field in this file to customize your portfolio content.
 *
 * Adding your downloadable PDF resume:
 *   1. Place your ATS-friendly single-column PDF in `/public/Sushritha_Pippara_Resume.pdf`.
 *   2. Set `resume.pdfUrl` to `"/Sushritha_Pippara_Resume.pdf"`.
 *
 * Adding project details & links:
 *   Update `roleAndContributions`, `githubUrl`, or `liveDemoUrl` on any project.
 *   Leave `githubUrl` / `liveDemoUrl` as `null` until real links are ready.
 */

export interface EducationItem {
  id: string;
  degree: string;
  durationLabel?: string;
  institution: string;
  metricLabel: string;
  metricValue: string;
}

export interface SkillItem {
  name: string;
  level?: 'Basics' | 'Learning' | 'Currently Learning';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  highlightBadge?: string;
  overview: string;
  problemStatement: string;
  objectivesLabel: string;
  objectives: string[];
  objectiveNote?: string;
  approach: string[];
  technologiesLabel: string;
  technologies: string[];
  roleAndContributions: string;
  roleIsPlaceholder?: boolean;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  diagramType: 'photobioreactor' | 'recruitment';
}

export interface CertificationItem {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  period?: string;
}

export interface AchievementTimelineItem {
  id: string;
  title: string;
  context: string;
  description: string;
  category: string;
}

export const portfolioData = {
  profile: {
    name: 'SUSHRITHA PIPPARA',
    displayName: 'Sushritha Pippara',
    logo: 'SP',
    headline: 'Engineering Student | Aspiring Software Developer',
    intro:
      'Motivated engineering student with an interest in software development, technology and problem-solving. Passionate about learning new technologies, exploring innovative ideas and building practical solutions through collaborative projects.',
    availabilityText: 'Open to Learning, Collaborations & Opportunities',
    institutionShort: 'BVRIT Hyderabad · B.Tech (2025–2029)',
  },

  heroHighlights: [
    {
      label: 'Degree',
      value: 'B.Tech (2025–2029)',
      detail: 'BVRIT Hyderabad College of Engineering for Women',
    },
    {
      label: 'Academic Standing',
      value: '8.65 CGPA',
      detail: 'Intermediate (MPC): 94%',
    },
    {
      label: 'Hackathon',
      value: 'Smart India Hackathon',
      detail: 'Algae-Based CO2 Filter Team Member',
    },
    {
      label: 'Membership',
      value: 'ISTE Student Member',
      detail: '2026–2029',
    },
  ],

  about: {
    heading: 'About Me',
    paragraph:
      'I am currently pursuing B.Tech at BVRIT Hyderabad College of Engineering for Women. I have an interest in software development, frontend technologies and emerging technologies. I enjoy participating in collaborative projects, learning programming concepts and exploring practical solutions to real-world problems.',
    pillars: [
      {
        title: 'Educational Background',
        description:
          'Pursuing B.Tech (2025–2029) at BVRIT Hyderabad with a current CGPA of 8.65 following 94% in Intermediate (MPC).',
      },
      {
        title: 'Technical Interests & Continuous Learning',
        description:
          'Building web interfaces with HTML and CSS while actively learning Python, Java, and JavaScript.',
      },
      {
        title: 'Problem-Solving & Team Collaboration',
        description:
          'Applying analytical thinking and teamwork across hackathons, sustainability initiatives, and technical events.',
      },
    ],
  },

  technicalSkills: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Foundations and languages currently in study',
      items: [
        { name: 'C', level: 'Basics' },
        { name: 'Python', level: 'Learning' },
        { name: 'Java', level: 'Currently Learning' },
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      subtitle: 'Markup, styling, and frontend fundamentals',
      items: [
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'JavaScript', level: 'Learning' },
        { name: 'Frontend Development' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Version control, databases, and AI prototyping',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'MySQL Workbench' },
        { name: 'Google AI Studio' },
      ],
    },
    {
      id: 'core',
      title: 'Core Skills',
      subtitle: 'Collaboration, leadership, and analytical reasoning',
      items: [
        { name: 'Teamwork' },
        { name: 'Time Management' },
        { name: 'Leadership' },
        { name: 'Communication' },
        { name: 'Critical Thinking' },
        { name: 'Problem Solving' },
        { name: 'Adaptability' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'algae-co2-filter',
      number: 'Project 01',
      title: 'Algae-Based CO2 Filter for Vehicle Exhaust',
      category: 'Sustainability | Smart India Hackathon',
      highlightBadge: 'Smart India Hackathon Team Member',
      overview:
        'A sustainability-focused project exploring biological carbon capture using microalgae for vehicle exhaust.',
      problemStatement:
        'Vehicle exhaust emits concentrated CO2 into the atmosphere, while conventional emission retrofits often lack compact integration or compatibility with existing engines.',
      objectivesLabel: 'Objective',
      objectives: [
        'Design a compact microalgae photobioreactor prototype targeting a 40%–60% reduction in vehicle-exhaust CO2 emissions during a continuous 30-minute bench test.',
      ],
      objectiveNote:
        'Important: The 40%–60% value is a project target for a continuous 30-minute bench test, not a verified achieved result.',
      approach: [
        'Biological carbon capture',
        'Compact photobioreactor design',
        'Real-time monitoring of operating conditions',
        'Gas–liquid contact',
        'Artificial illumination',
      ],
      technologiesLabel: 'Components',
      technologies: [
        'Microalgae',
        'Photobioreactor',
        'Gas–liquid contact',
        'Artificial illumination',
      ],
      roleAndContributions:
        'Smart India Hackathon Team Member — [Editable in src/data/portfolio.ts: Specify your research, design, monitoring, or presentation contributions.]',
      roleIsPlaceholder: true,
      githubUrl: null,
      liveDemoUrl: null,
      diagramType: 'photobioreactor',
    },
    {
      id: 'smart-recruitment-portal',
      number: 'Project 02',
      title: 'Smart Recruitment Portal',
      category: 'Recruitment Technology | Web Development',
      overview:
        'A recruitment-focused portal designed to automate resume screening and shortlisting and improve candidate-to-role matching.',
      problemStatement:
        'Manual resume screening and shortlisting increase hiring turnaround time, recruitment costs, and friction for both applicants and hiring teams.',
      objectivesLabel: 'Objectives',
      objectives: [
        'Automate resume screening',
        'Improve candidate-role matching',
        'Reduce recruitment time and costs',
        'Improve candidate and recruiter experience',
        'Support data-driven hiring decisions',
      ],
      approach: [
        'Automated resume intake and structured screening workflow',
        'Candidate-to-role matching aligned with recruiter shortlisting needs',
        'Unified experience spanning frontend, mobile, databases, and APIs',
      ],
      technologiesLabel: 'Technology Areas',
      technologies: ['Frontend and mobile', 'Databases', 'APIs'],
      roleAndContributions:
        'Project Contributor — [Editable in src/data/portfolio.ts: Add your specific frontend, database planning, or collaborative contributions.]',
      roleIsPlaceholder: true,
      githubUrl: null,
      liveDemoUrl: null,
      diagramType: 'recruitment',
    },
  ] as ProjectItem[],

  education: [
    {
      id: 'btech',
      degree: 'B.Tech',
      durationLabel: '2025–2029',
      institution: 'BVRIT Hyderabad College of Engineering for Women',
      metricLabel: 'Current CGPA',
      metricValue: '8.65',
    },
    {
      id: 'intermediate',
      degree: 'Intermediate (MPC)',
      durationLabel: '2023–2025',
      institution: 'Narayana Junior College',
      metricLabel: 'Percentage',
      metricValue: '94%',
    },
    {
      id: 'ssc',
      degree: 'SSC',
      institution: 'SR Prime School, Nirmal',
      metricLabel: 'CGPA',
      metricValue: '9.5',
    },
  ] as EducationItem[],

  certifications: [
    {
      id: 'unstop-java-ai',
      title: 'Java Programming with AI',
      subtitle: 'Course Completion',
      issuer: 'Unstop',
    },
    {
      id: 'anthropic-ai-fluency',
      title: 'AI Fluency: Framework & Foundations',
      subtitle: 'Certification / Course',
      issuer: 'Anthropic',
    },
    {
      id: 'iste-member',
      title: 'ISTE Student Member',
      subtitle: 'Professional Student Membership',
      issuer: 'Indian Society for Technical Education',
      period: '2026–2029',
    },
    {
      id: 'spectrum-volunteer',
      title: 'Volunteer Service Award',
      subtitle: 'National Science Day · SPECTRUM 2026',
      issuer: 'BVRIT Hyderabad',
    },
    {
      id: 'decoder-participant',
      title: 'DECODER Participant',
      subtitle: "Engineers' Day 2025",
      issuer: 'BVRIT Hyderabad',
    },
  ] as CertificationItem[],

  achievementsTimeline: [
    {
      id: 'sih-team',
      title: 'Smart India Hackathon – Team Member',
      context: 'Algae-Based CO2 Filter for Vehicle Exhaust',
      category: 'National Hackathon Participation',
      description:
        'Collaborated with a student engineering team on a compact microalgae photobioreactor concept targeting biological carbon capture from vehicle exhaust.',
    },
    {
      id: 'sustainability-coordinator',
      title: 'Coordinator for Sustainability-Focused Action Activities',
      context: 'Campus & Environmental Initiatives',
      category: 'Leadership & Coordination',
      description:
        'Coordinated sustainability-oriented student activities, fostering collaborative participation and awareness.',
    },
    {
      id: 'spectrum-award-timeline',
      title: 'Volunteer Service Award – National Science Day, SPECTRUM 2026',
      context: 'BVRIT Hyderabad',
      category: 'Service & Recognition',
      description:
        'Recognized for volunteer contributions during National Science Day SPECTRUM 2026 technical activities.',
    },
    {
      id: 'decoder-timeline',
      title: "DECODER Participant – Engineers' Day 2025",
      context: 'BVRIT Hyderabad',
      category: 'Technical Competition',
      description:
        "Participated in the DECODER technical event organized for Engineers' Day 2025.",
    },
  ] as AchievementTimelineItem[],

  contact: {
    heading: "Let's Connect",
    subtitle:
      'I am always interested in learning, collaborating and exploring meaningful technology opportunities.',
    email: 'sushrithapippera@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/sushrithapippara',
    linkedinLabel: 'linkedin.com/in/sushrithapippara',
    githubUrl: 'https://github.com/25wh1a05v4-Sushritha',
    githubLabel: 'github.com/25wh1a05v4-Sushritha',
  },

  resume: {
    heading: 'Explore My Resume',
    subtitle: 'Discover my educational background, technical skills, projects and achievements.',
    /**
     * Replace `null` with `"/Sushritha_Pippara_Resume.pdf"` once you add your
     * actual ATS-friendly single-column PDF into `/public/`.
     */
    pdfUrl: null as string | null,
    expectedFilePath: '/public/Sushritha_Pippara_Resume.pdf',
  },

  footer: {
    tagline: 'Learning. Building. Growing.',
  },
};
