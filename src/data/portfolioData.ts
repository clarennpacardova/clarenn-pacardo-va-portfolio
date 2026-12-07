export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ValueCard {
  id: string;
  title: string;
  description: string;
  icon: 'hearing' | 'forum' | 'favorite';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'support_agent' | 'mail' | 'task_alt';
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ToolCategory {
  id: string;
  title: string;
  workflowFocus: string;
  icon: 'chat' | 'headset' | 'checklist' | 'documentation';
}

export interface QuizQuestion {
  id: 'q1' | 'q2' | 'q3';
  number: number;
  question: string;
  options: string[];
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC9KUX_gW8sGtXLtH5pEzNvyqrA_-tH3ODUuVgUOjGmlbjsqdvplTNawL9vKys46Ak9qFoDXrlmFnUvZY8q0ul-XTZRmEWxNGwyp8WM6myoNV6VAp1ne13Bu1yyBNbefgr6YyI-0eSfnM_S0Zx_L5t2OdFEY0P5NGxekmthoErgnifOr5HxJW3mc-ktxiOZ5yFZNt1a9dHxi_hQD4CN8ODW5P9VBzLomvgjMmDiuXDGc36IXm4hCi_4';

export const CONTACT_EMAIL = 'clarennpacardo.va@gmail.com';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'tools', label: 'Tools', href: '#tools' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_VALUES: ValueCard[] = [
  {
    id: 'attentive-support',
    title: 'Attentive Support',
    description: 'Thoughtful assistance that considers customer concerns and needs.',
    icon: 'hearing',
  },
  {
    id: 'clear-communication',
    title: 'Clear Communication',
    description: 'Professional and approachable communication throughout customer interactions.',
    icon: 'forum',
  },
  {
    id: 'customer-experience',
    title: 'Customer Experience',
    description: 'A customer-focused approach that values every interaction.',
    icon: 'favorite',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'customer-support-assistance',
    title: 'Customer Support Assistance',
    description:
      'Support customer interactions through attentive assistance and thoughtful responses.',
    icon: 'support_agent',
  },
  {
    id: 'client-communication-support',
    title: 'Client Communication Support',
    description:
      'Help maintain clear, professional, and approachable communication with clients.',
    icon: 'mail',
  },
  {
    id: 'customer-experience-support',
    title: 'Customer Experience Support',
    description:
      'Support positive customer interactions by keeping customer needs and communication in focus.',
    icon: 'task_alt',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Understand',
    description: 'Listen to customer concerns and identify what assistance is needed.',
  },
  {
    stepNumber: 2,
    title: 'Communicate',
    description: 'Provide clear, professional, and approachable communication.',
  },
  {
    stepNumber: 3,
    title: 'Assist',
    description: 'Support customer requests with attention and care.',
  },
  {
    stepNumber: 4,
    title: 'Follow Through',
    description: 'Help ensure customer concerns and requests receive appropriate attention.',
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'communication',
    title: 'Communication',
    workflowFocus: 'Email, messaging & client channels',
    icon: 'chat',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    workflowFocus: 'Inquiry triage & thoughtful responses',
    icon: 'headset',
  },
  {
    id: 'workflow-organization',
    title: 'Task and Workflow Organization',
    workflowFocus: 'Task tracking & organized follow-ups',
    icon: 'checklist',
  },
  {
    id: 'documentation',
    title: 'Documentation',
    workflowFocus: 'Client notes, guides & clear records',
    icon: 'documentation',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    question: 'What type of support are you looking for?',
    options: [
      'Customer Support Assistance',
      'Client Communication Support',
      'Customer Experience Support',
      'A combination of services',
    ],
  },
  {
    id: 'q2',
    number: 2,
    question: 'What is your main priority?',
    options: [
      'Attentive customer assistance',
      'Clear client communication',
      'Better customer interactions',
      'More organized support workflows',
    ],
  },
  {
    id: 'q3',
    number: 3,
    question: 'What best describes your business?',
    options: [
      'Small Business',
      'Online Business',
      'Service-Based Business',
      'Other',
    ],
  },
];
