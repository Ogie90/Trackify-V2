export type Status = 'draft' | 'approval' | 'approved' | 'progress' | 'waiting' | 'completed';
export type CollaborationStatus = 'active' | 'paused' | 'completed';

export interface Client {
  id: string;
  company: string;
  contactName: string;
  email: string;
  status: CollaborationStatus;
  activeProposals: number;
  activeProjects: number;
  notes?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  color: string;
}

export interface Proposal {
  id: string;
  proposalId: string;
  client: string;
  title: string;
  description: string;
  price: number;
  sentDate: string;
  deadline: string;
  terms: string;
  status: Status;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  stage: Status;
  dueDate: string;
  startDate: string;
  proposalId: string;
  fileCount: number;
  lastUpdate: string;
  team: TeamMember[];
  waitingReason?: string;
}

export const clients: Client[] = [
  { id: '1', company: 'Bloom Studio', contactName: 'Lisa Park', email: 'lisa@bloomstudio.com', status: 'active', activeProposals: 1, activeProjects: 1, notes: 'Long-term retainer client, prefer Slack for comms.' },
  { id: '2', company: 'Northlane', contactName: 'David Keller', email: 'david@northlane.io', status: 'active', activeProposals: 1, activeProjects: 1, notes: 'Branding project in review phase.' },
  { id: '3', company: 'Elevate Dental', contactName: 'Maria Santos', email: 'maria@elevatedental.com', status: 'active', activeProposals: 1, activeProjects: 1 },
  { id: '4', company: 'GlobalText', contactName: 'Thomas Braun', email: 'thomas@globaltext.de', status: 'paused', activeProposals: 1, activeProjects: 1, notes: 'Client response overdue — follow up next week.' },
  { id: '5', company: 'Atelier Forma', contactName: 'Yuki Tanaka', email: 'yuki@atelierforma.jp', status: 'completed', activeProposals: 0, activeProjects: 0, notes: 'Project delivered. Great collaboration.' },
];

export const teamMembers: TeamMember[] = [
  { id: '1', name: 'Sarah Chen', initials: 'SC', color: 'bg-violet-500' },
  { id: '2', name: 'Marcus Webb', initials: 'MW', color: 'bg-blue-500' },
  { id: '3', name: 'Elena Rossi', initials: 'ER', color: 'bg-emerald-500' },
  { id: '4', name: 'James Liu', initials: 'JL', color: 'bg-orange-500' },
  { id: '5', name: 'Ana Torres', initials: 'AT', color: 'bg-pink-500' },
];

export const proposals: Proposal[] = [
  {
    id: '1',
    proposalId: 'PRO-001',
    client: 'Bloom Studio',
    title: 'Website Redesign',
    description: 'Complete redesign of the corporate website including new information architecture, responsive design, and CMS integration.',
    price: 12500,
    sentDate: '2025-03-01',
    deadline: '2025-04-15',
    terms: 'Payment in 3 milestones: 30% upfront, 40% on design approval, 30% on delivery. Includes 2 revision rounds.',
    status: 'draft',
  },
  {
    id: '2',
    proposalId: 'PRO-002',
    client: 'Northlane',
    title: 'Brand Guidelines',
    description: 'Development of comprehensive brand guidelines including logo usage, typography, color palette, and application examples.',
    price: 8200,
    sentDate: '2025-02-28',
    deadline: '2025-03-28',
    terms: 'Payment 50% upfront, 50% on delivery. Includes 1 revision round.',
    status: 'approval',
  },
  {
    id: '3',
    proposalId: 'PRO-003',
    client: 'Elevate Dental',
    title: 'SEO Audit',
    description: 'Full SEO audit covering technical SEO, on-page optimization, content strategy, and competitor analysis with actionable recommendations.',
    price: 4800,
    sentDate: '2025-02-25',
    deadline: '2025-04-01',
    terms: 'Full payment on delivery. Report delivered as PDF + interactive dashboard.',
    status: 'approval',
  },
  {
    id: '4',
    proposalId: 'PRO-004',
    client: 'GlobalText',
    title: 'Translation Package',
    description: 'Multi-language translation of marketing materials, website content, and product documentation into 5 target languages.',
    price: 6300,
    sentDate: '2025-03-03',
    deadline: '2025-03-20',
    terms: 'Payment per milestone per language. Includes proofreading and QA review.',
    status: 'draft',
  },
  {
    id: '5',
    proposalId: 'PRO-005',
    client: 'Atelier Forma',
    title: 'Interior Concept',
    description: 'Concept development for boutique retail space including mood boards, material selection, and 3D visualization.',
    price: 15000,
    sentDate: '2025-02-20',
    deadline: '2025-03-30',
    terms: 'Payment in 2 milestones: 50% upfront, 50% on final concept approval.',
    status: 'approved',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Website Redesign',
    client: 'Bloom Studio',
    stage: 'progress',
    dueDate: '2025-04-15',
    startDate: '2025-03-05',
    proposalId: '1',
    fileCount: 24,
    lastUpdate: '2 hours ago',
    team: [teamMembers[0], teamMembers[1], teamMembers[2]],
  },
  {
    id: '2',
    title: 'Brand Guidelines',
    client: 'Northlane',
    stage: 'waiting',
    dueDate: '2025-03-28',
    startDate: '2025-03-01',
    proposalId: '2',
    fileCount: 12,
    lastUpdate: '1 day ago',
    team: [teamMembers[1], teamMembers[3]],
    waitingReason: 'Waiting for brand review',
  },
  {
    id: '3',
    title: 'SEO Audit',
    client: 'Elevate Dental',
    stage: 'progress',
    dueDate: '2025-04-01',
    startDate: '2025-03-02',
    proposalId: '3',
    fileCount: 8,
    lastUpdate: '4 hours ago',
    team: [teamMembers[2], teamMembers[4]],
  },
  {
    id: '4',
    title: 'Translation Package',
    client: 'GlobalText',
    stage: 'waiting',
    dueDate: '2025-03-20',
    startDate: '2025-03-04',
    proposalId: '4',
    fileCount: 36,
    lastUpdate: '3 days ago',
    team: [teamMembers[0], teamMembers[3], teamMembers[4]],
    waitingReason: 'Client response overdue',
  },
  {
    id: '5',
    title: 'Interior Concept',
    client: 'Atelier Forma',
    stage: 'completed',
    dueDate: '2025-02-28',
    startDate: '2025-02-01',
    proposalId: '5',
    fileCount: 42,
    lastUpdate: '1 week ago',
    team: [teamMembers[1], teamMembers[2]],
  },
];

// Analytics data
export const pipelineData = {
  draft: 4,
  approval: 7,
  approved: 12,
};

export const activeProjectsChartData = [
  { week: 'W1', progress: 3, waiting: 1, completed: 0 },
  { week: 'W2', progress: 5, waiting: 2, completed: 1 },
  { week: 'W3', progress: 4, waiting: 3, completed: 2 },
  { week: 'W4', progress: 6, waiting: 2, completed: 3 },
  { week: 'W5', progress: 5, waiting: 4, completed: 4 },
  { week: 'W6', progress: 7, waiting: 3, completed: 5 },
  { week: 'W7', progress: 8, waiting: 2, completed: 6 },
];

export const pendingActionsData = [
  { name: 'Approvals', value: 5, fill: 'hsl(33, 100%, 50%)' },
  { name: 'File Reviews', value: 3, fill: 'hsl(262, 52%, 47%)' },
  { name: 'Overdue', value: 2, fill: 'hsl(0, 72%, 51%)' },
];

export const weeklyActivityData = [
  { day: 'Mon', uploads: 4, approvals: 2, completed: 1 },
  { day: 'Tue', uploads: 6, approvals: 3, completed: 2 },
  { day: 'Wed', uploads: 3, approvals: 5, completed: 3 },
  { day: 'Thu', uploads: 8, approvals: 4, completed: 2 },
  { day: 'Fri', uploads: 5, approvals: 6, completed: 4 },
  { day: 'Sat', uploads: 2, approvals: 1, completed: 1 },
  { day: 'Sun', uploads: 1, approvals: 2, completed: 3 },
];

export const summaryStats = {
  awaitingApproval: 7,
  waitingOnClient: 3,
  completedThisWeek: 2,
};

// Kanban columns config
export const kanbanColumns = [
  { id: 'draft', title: 'Draft Proposals', color: 'hsl(var(--status-draft))' },
  { id: 'approval', title: 'Awaiting Approval', color: 'hsl(var(--status-approval))' },
  { id: 'progress', title: 'In Progress', color: 'hsl(var(--status-progress))' },
  { id: 'waiting', title: 'Waiting on Client', color: 'hsl(var(--status-waiting))' },
  { id: 'completed', title: 'Completed', color: 'hsl(var(--status-completed))' },
] as const;
