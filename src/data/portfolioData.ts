export type SkillCategory = 'All' | 'Languages & CS' | 'Web & Frontend' | 'Databases & Tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  context: string;
}

export type ProjectCategory = 'All' | 'AI & Vision' | 'Web Apps';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  details: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  repositorySlug: string;
  liveDemoPlaceholder: string;
}

export interface ProfileData {
  name: string;
  role: string;
  university: string;
  degree: string;
  semester: string;
  email: string;
  locationPlaceholder: string;
  phonePlaceholder: string;
  cgpaPlaceholder: string;
  graduationPlaceholder: string;
  linkedinPlaceholder: string;
  githubPlaceholder: string;
  portraitImage: string;
}

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Annapureddy Thripada',
  role: 'Aspiring AI/ML Engineer',
  university: 'REVA University',
  degree: 'BTech in Artificial Intelligence and Machine Learning',
  semester: '3rd Semester',
  email: 'annapureddythripada@gmail.com',
  locationPlaceholder: '[Location Placeholder]',
  phonePlaceholder: '[Phone Number Placeholder]',
  cgpaPlaceholder: '[CGPA / Percentage Placeholder]',
  graduationPlaceholder: '[Expected Graduation Year Placeholder]',
  linkedinPlaceholder: '[LinkedIn Profile URL Placeholder]',
  githubPlaceholder: '[GitHub Profile URL Placeholder]',
  portraitImage: '/src/assets/images/profile_silhouette_avatar_1796210323023.jpg',
};

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Languages & CS',
    context: 'Primary language for AI/ML experiments, scripting, and problem solving',
  },
  {
    name: 'C',
    category: 'Languages & CS',
    context: 'Foundational systems programming, memory concepts, and algorithmic logic',
  },
  {
    name: 'Data Structures',
    category: 'Languages & CS',
    context: 'Arrays, linked lists, stacks, queues, trees, and complexity analysis',
  },
  {
    name: 'OOP',
    category: 'Languages & CS',
    context: 'Modular class design, encapsulation, inheritance, and polymorphism',
  },
  {
    name: 'HTML',
    category: 'Web & Frontend',
    context: 'Semantic document structure and accessible web page markup',
  },
  {
    name: 'CSS',
    category: 'Web & Frontend',
    context: 'Responsive layouts, Flexbox, Grid, and modern dark-theme styling',
  },
  {
    name: 'JavaScript',
    category: 'Web & Frontend',
    context: 'Interactive DOM workflows, async logic, and client-side state',
  },
  {
    name: 'React',
    category: 'Web & Frontend',
    context: 'Reusable component architecture, hooks, and single-page interfaces',
  },
  {
    name: 'Supabase',
    category: 'Databases & Tools',
    context: 'Backend services, PostgreSQL data modeling, and authentication workflows',
  },
  {
    name: 'MySQL',
    category: 'Databases & Tools',
    context: 'Relational queries, table joins, constraints, and schema design',
  },
  {
    name: 'DBMS',
    category: 'Databases & Tools',
    context: 'Normalization, ER modeling, indexing fundamentals, and ACID concepts',
  },
  {
    name: 'Git',
    category: 'Databases & Tools',
    context: 'Branching, commit history management, and collaborative code workflows',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'privashield',
    title: 'Privashield',
    subtitle: 'Image Morphing Detection',
    category: 'AI & Vision',
    summary:
      'An AI-focused visual forensics project built to detect morphed and manipulated facial images, helping safeguard digital identity and biometric verification workflows.',
    details: [
      'Analyzes facial regions and subtle blending artifacts introduced when two identities are morphed into a single image.',
      'Designed around structured preprocessing and feature inspection to distinguish authentic portraits from synthetic morphs.',
      'Built with an emphasis on privacy protection and trustworthy identity verification pipelines.',
    ],
    stack: ['Python', 'Computer Vision', 'Image Forensics', 'Machine Learning'],
    image: '/src/assets/images/project_privashield_vision_1796210324264.jpg',
    imageAlt: 'Privashield facial morphing analysis wireframe visualization',
    repositorySlug: 'privashield',
    liveDemoPlaceholder: '[Live Demo URL Placeholder]',
  },
  {
    id: 'minesafe-vision',
    title: 'MineSafe Vision',
    subtitle: 'Fog Detection',
    category: 'AI & Vision',
    summary:
      'A computer vision safety solution aimed at identifying dense fog and low-visibility conditions in mining environments to support earlier hazard alerts.',
    details: [
      'Evaluates frame contrast, visibility attenuation, and atmospheric haze patterns across camera feeds.',
      'Targets safer navigation and real-time environmental monitoring in challenging underground or industrial sites.',
      'Structured for modular integration with alert dashboards and field camera streams.',
    ],
    stack: ['Python', 'Computer Vision', 'Visibility Analysis', 'Safety AI'],
    image: '/src/assets/images/project_minesafe_fog_1796210324955.jpg',
    imageAlt: 'MineSafe Vision tunnel fog detection depth visualization',
    repositorySlug: 'minesafe-vision',
    liveDemoPlaceholder: '[Live Demo URL Placeholder]',
  },
  {
    id: 'todo-application',
    title: 'To-Do List Application',
    subtitle: 'Productivity Web App',
    category: 'Web Apps',
    summary:
      'A responsive task management web application focused on fast daily planning, clean task filtering, and intuitive status updates across desktop and mobile viewports.',
    details: [
      'Supports creating, editing, completing, and filtering tasks with immediate interface feedback.',
      'Organized with reusable UI components and clean state management for reliable everyday use.',
      'Crafted with responsive layouts and clear visual hierarchy for distraction-free planning.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    image: '/src/assets/images/project_todo_workspace_1796210324811.jpg',
    imageAlt: 'Minimalist dark obsidian glass task list workspace visual',
    repositorySlug: 'todo-list-application',
    liveDemoPlaceholder: '[Live Demo URL Placeholder]',
  },
  {
    id: 'smart-budget-planner',
    title: 'Smart Budget Planner',
    subtitle: 'Personal Finance Tracker',
    category: 'Web Apps',
    summary:
      'A structured personal finance web application for logging expenses, organizing monthly categories, and monitoring spending balance against savings goals.',
    details: [
      'Tracks income and expense entries by category to surface clear spending patterns.',
      'Helps users compare planned budgets against actual expenditure in real time.',
      'Designed with clean numeric alignment and relational data principles.',
    ],
    stack: ['JavaScript', 'React', 'CSS', 'Data Modeling'],
    image: '/src/assets/images/project_budget_planner_1796210325652.jpg',
    imageAlt: 'Dark glass financial trend curves visualization for Smart Budget Planner',
    repositorySlug: 'smart-budget-planner',
    liveDemoPlaceholder: '[Live Demo URL Placeholder]',
  },
];
