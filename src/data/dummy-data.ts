// Re-export types for backward compatibility
export type { Status, CollaborationStatus, Client, TeamMember, Proposal, Project, Notification, NotificationType, FileItem, ActivityEntry, ActivityType, ProjectFile, ProjectActivity } from '@/types';
import type { Client, TeamMember, Proposal, Project, Notification, FileItem, ActivityEntry, ProjectFile, ProjectActivity } from '@/types';

// ── Core entities ────────────────────────────────────────────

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
  { id: '1', proposalId: 'PRO-001', client: 'Bloom Studio', title: 'Website Redesign', description: 'Complete redesign of the corporate website including new information architecture, responsive design, and CMS integration.', price: 12500, sentDate: '2025-03-01', deadline: '2025-04-15', terms: 'Payment in 3 milestones: 30% upfront, 40% on design approval, 30% on delivery. Includes 2 revision rounds.', status: 'draft' },
  { id: '2', proposalId: 'PRO-002', client: 'Northlane', title: 'Brand Guidelines', description: 'Development of comprehensive brand guidelines including logo usage, typography, color palette, and application examples.', price: 8200, sentDate: '2025-02-28', deadline: '2025-03-28', terms: 'Payment 50% upfront, 50% on delivery. Includes 1 revision round.', status: 'approval' },
  { id: '3', proposalId: 'PRO-003', client: 'Elevate Dental', title: 'SEO Audit', description: 'Full SEO audit covering technical SEO, on-page optimization, content strategy, and competitor analysis with actionable recommendations.', price: 4800, sentDate: '2025-02-25', deadline: '2025-04-01', terms: 'Full payment on delivery. Report delivered as PDF + interactive dashboard.', status: 'approval' },
  { id: '4', proposalId: 'PRO-004', client: 'GlobalText', title: 'Translation Package', description: 'Multi-language translation of marketing materials, website content, and product documentation into 5 target languages.', price: 6300, sentDate: '2025-03-03', deadline: '2025-03-20', terms: 'Payment per milestone per language. Includes proofreading and QA review.', status: 'draft' },
  { id: '5', proposalId: 'PRO-005', client: 'Atelier Forma', title: 'Interior Concept', description: 'Concept development for boutique retail space including mood boards, material selection, and 3D visualization.', price: 15000, sentDate: '2025-02-20', deadline: '2025-03-30', terms: 'Payment in 2 milestones: 50% upfront, 50% on final concept approval.', status: 'approved' },
];

export const projects: Project[] = [
  { id: '1', title: 'Website Redesign', client: 'Bloom Studio', stage: 'progress', dueDate: '2025-04-15', startDate: '2025-03-05', proposalId: '1', fileCount: 24, lastUpdate: '2 hours ago', team: [teamMembers[0], teamMembers[1], teamMembers[2]] },
  { id: '2', title: 'Brand Guidelines', client: 'Northlane', stage: 'waiting', dueDate: '2025-03-28', startDate: '2025-03-01', proposalId: '2', fileCount: 12, lastUpdate: '1 day ago', team: [teamMembers[1], teamMembers[3]], waitingReason: 'Waiting for brand review' },
  { id: '3', title: 'SEO Audit', client: 'Elevate Dental', stage: 'progress', dueDate: '2025-04-01', startDate: '2025-03-02', proposalId: '3', fileCount: 8, lastUpdate: '4 hours ago', team: [teamMembers[2], teamMembers[4]] },
  { id: '4', title: 'Translation Package', client: 'GlobalText', stage: 'waiting', dueDate: '2025-03-20', startDate: '2025-03-04', proposalId: '4', fileCount: 36, lastUpdate: '3 days ago', team: [teamMembers[0], teamMembers[3], teamMembers[4]], waitingReason: 'Client response overdue' },
  { id: '5', title: 'Interior Concept', client: 'Atelier Forma', stage: 'completed', dueDate: '2025-02-28', startDate: '2025-02-01', proposalId: '5', fileCount: 42, lastUpdate: '1 week ago', team: [teamMembers[1], teamMembers[2]] },
];

// ── Notifications ────────────────────────────────────────────

export const notifications: Notification[] = [
  { id: '1', type: 'proposal_approved', title: 'Proposal Approved', description: 'Sarah Chen approved "Website Redesign Proposal"', timestamp: '2 hours ago', read: false, link: '/proposals/1' },
  { id: '2', type: 'project_waiting', title: 'Waiting on Client', description: '"Brand Identity" moved to Waiting on Client — review needed from Acme Corp', timestamp: '4 hours ago', read: false, link: '/projects/2' },
  { id: '3', type: 'file_uploaded', title: 'File Uploaded for Review', description: 'New file "homepage-mockup-v3.fig" uploaded to Website Redesign', timestamp: '6 hours ago', read: false, link: '/projects/1' },
  { id: '4', type: 'client_overdue', title: 'Client Response Overdue', description: 'TechVentures has not responded to "App Development Proposal" for 5 days', timestamp: '1 day ago', read: true, link: '/proposals/3' },
  { id: '5', type: 'proposal_needs_review', title: 'Needs Review', description: '"SEO Audit Proposal" is awaiting approval from NovaTech', timestamp: '2 days ago', read: true, link: '/proposals/2' },
  { id: '6', type: 'project_waiting', title: 'Waiting on Client', description: '"E-commerce Platform" needs client feedback on the checkout flow', timestamp: '3 days ago', read: true, link: '/projects/3' },
];

// ── Files ────────────────────────────────────────────────────

export const allFiles: FileItem[] = [
  { id: '1', name: 'brand-guidelines-v2.pdf', project: 'Website Redesign', projectId: '1', client: 'Bloom Studio', addedBy: 'Sarah Chen', addedDate: '2025-03-05', size: '2.4 MB' },
  { id: '2', name: 'homepage-mockup.fig', project: 'Website Redesign', projectId: '1', client: 'Bloom Studio', addedBy: 'Marcus Webb', addedDate: '2025-03-06', size: '8.1 MB' },
  { id: '3', name: 'content-sitemap.xlsx', project: 'Website Redesign', projectId: '1', client: 'Bloom Studio', addedBy: 'Elena Rossi', addedDate: '2025-03-07', size: '340 KB' },
  { id: '4', name: 'logo-variations.ai', project: 'Brand Guidelines', projectId: '2', client: 'Northlane', addedBy: 'Marcus Webb', addedDate: '2025-03-02', size: '5.6 MB' },
  { id: '5', name: 'color-palette.pdf', project: 'Brand Guidelines', projectId: '2', client: 'Northlane', addedBy: 'James Liu', addedDate: '2025-03-03', size: '1.2 MB' },
  { id: '6', name: 'seo-report-draft.pdf', project: 'SEO Audit', projectId: '3', client: 'Elevate Dental', addedBy: 'Elena Rossi', addedDate: '2025-03-08', size: '3.8 MB' },
  { id: '7', name: 'keyword-research.csv', project: 'SEO Audit', projectId: '3', client: 'Elevate Dental', addedBy: 'Ana Torres', addedDate: '2025-03-07', size: '120 KB' },
  { id: '8', name: 'translation-glossary.xlsx', project: 'Translation Package', projectId: '4', client: 'GlobalText', addedBy: 'Sarah Chen', addedDate: '2025-03-04', size: '890 KB' },
  { id: '9', name: 'source-content-en.docx', project: 'Translation Package', projectId: '4', client: 'GlobalText', addedBy: 'James Liu', addedDate: '2025-03-05', size: '1.5 MB' },
  { id: '10', name: 'mood-board-final.pdf', project: 'Interior Concept', projectId: '5', client: 'Atelier Forma', addedBy: 'Marcus Webb', addedDate: '2025-02-15', size: '12.3 MB' },
];

// ── Activity log ─────────────────────────────────────────────

export const activityLog: ActivityEntry[] = [
  { id: '1', type: 'file_uploaded', description: 'Elena Rossi uploaded "seo-report-draft.pdf" to SEO Audit', date: '2025-03-08', time: '3:30 PM', linkTo: '/projects/3' },
  { id: '2', type: 'status_change', description: 'Translation Package status changed to "Waiting on Client"', date: '2025-03-08', time: '11:00 AM', linkTo: '/projects/4' },
  { id: '3', type: 'client_viewed', description: 'David Keller viewed Brand Guidelines proposal', date: '2025-03-07', time: '4:15 PM', linkTo: '/proposals/2' },
  { id: '4', type: 'file_uploaded', description: 'Marcus Webb uploaded "homepage-mockup.fig" to Website Redesign', date: '2025-03-06', time: '11:15 AM', linkTo: '/projects/1' },
  { id: '5', type: 'team_added', description: 'Elena Rossi added to Website Redesign team', date: '2025-03-07', time: '8:45 AM', linkTo: '/projects/1' },
  { id: '6', type: 'proposal_approved', description: 'Atelier Forma approved Interior Concept proposal ($15,000)', date: '2025-03-05', time: '2:00 PM', linkTo: '/proposals/5' },
  { id: '7', type: 'project_created', description: 'New project created: SEO Audit for Elevate Dental', date: '2025-03-02', time: '10:30 AM', linkTo: '/projects/3' },
  { id: '8', type: 'status_change', description: 'Website Redesign moved to "In Progress"', date: '2025-03-05', time: '9:30 AM', linkTo: '/projects/1' },
  { id: '9', type: 'file_uploaded', description: 'Sarah Chen uploaded "brand-guidelines-v2.pdf" to Website Redesign', date: '2025-03-05', time: '2:00 PM', linkTo: '/projects/1' },
  { id: '10', type: 'project_created', description: 'New project created: Brand Guidelines for Northlane', date: '2025-03-01', time: '9:00 AM', linkTo: '/projects/2' },
];

// ── Project detail data ──────────────────────────────────────

export const projectFiles: ProjectFile[] = [
  { id: '1', name: 'brand-guidelines-v2.pdf', date: '2025-03-05', by: 'Sarah Chen' },
  { id: '2', name: 'homepage-mockup.fig', date: '2025-03-06', by: 'Marcus Webb' },
  { id: '3', name: 'content-sitemap.xlsx', date: '2025-03-07', by: 'Elena Rossi' },
];

export const projectActivity: ProjectActivity[] = [
  { id: '1', action: 'Project created from proposal', date: '2025-03-01', time: '10:00 AM' },
  { id: '2', action: 'Status changed to In Progress', date: '2025-03-05', time: '9:30 AM' },
  { id: '3', action: 'File uploaded: brand-guidelines-v2.pdf', date: '2025-03-05', time: '2:00 PM' },
  { id: '4', action: 'File uploaded: homepage-mockup.fig', date: '2025-03-06', time: '11:15 AM' },
  { id: '5', action: 'Team member added: Elena Rossi', date: '2025-03-07', time: '8:45 AM' },
];

export const proposalActivity: ProjectActivity[] = [
  { id: '1', action: 'Proposal created', date: '2025-02-20', time: '10:30 AM' },
  { id: '2', action: 'Sent to client', date: '2025-02-20', time: '11:00 AM' },
  { id: '3', action: 'Client viewed proposal', date: '2025-02-21', time: '2:15 PM' },
  { id: '4', action: 'Status updated', date: '2025-02-22', time: '9:00 AM' },
];

// ── Client-facing data ───────────────────────────────────────

export const clientViewFiles = [
  { id: '1', name: 'brand-guidelines', version: 'v2' as const, ext: 'pdf', date: '2025-03-07', size: '2.4 MB' },
  { id: '2', name: 'homepage-mockup', version: 'v3' as const, ext: 'fig', date: '2025-03-06', size: '8.1 MB' },
  { id: '3', name: 'content-sitemap', version: null, ext: 'xlsx', date: '2025-03-05', size: '340 KB' },
  { id: '4', name: 'logo-assets', version: 'v1' as const, ext: 'zip', date: '2025-03-03', size: '12.6 MB' },
  { id: '5', name: 'project-brief', version: null, ext: 'pdf', date: '2025-02-28', size: '1.1 MB' },
];

export const clientProjectFiles = [
  { id: '1', name: 'brand-guidelines-v2.pdf', date: '2025-03-05' },
  { id: '2', name: 'homepage-mockup.fig', date: '2025-03-06' },
  { id: '3', name: 'content-sitemap.xlsx', date: '2025-03-07' },
];

export const clientPendingActions = [
  { id: '1', description: 'Review and approve homepage mockup', dueDate: '2025-03-10' },
  { id: '2', description: 'Provide feedback on content structure', dueDate: '2025-03-12' },
];

export const clientPendingFiles = [
  { id: '1', name: 'Final logo options.zip', description: 'Please review and select your preferred logo variant', date: '2025-03-07' },
  { id: '2', name: 'Content draft v2.docx', description: 'Updated copy for the homepage — needs your feedback', date: '2025-03-06' },
];

// ── Analytics data ───────────────────────────────────────────

export const pipelineData = { draft: 4, approval: 7, approved: 12 };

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

export const summaryStats = { awaitingApproval: 7, waitingOnClient: 3, completedThisWeek: 2 };

// ── Kanban columns config ────────────────────────────────────

export const kanbanColumns = [
  { id: 'draft', title: 'Draft Proposals', color: 'hsl(var(--status-draft))' },
  { id: 'approval', title: 'Awaiting Approval', color: 'hsl(var(--status-approval))' },
  { id: 'progress', title: 'In Progress', color: 'hsl(var(--status-progress))' },
  { id: 'waiting', title: 'Waiting on Client', color: 'hsl(var(--status-waiting))' },
  { id: 'completed', title: 'Completed', color: 'hsl(var(--status-completed))' },
] as const;
