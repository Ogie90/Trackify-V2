// ── Entity Types ──────────────────────────────────────────────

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

export type NotificationType = 'proposal_approved' | 'proposal_needs_review' | 'project_waiting' | 'file_uploaded' | 'client_overdue';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  link: string;
}

export interface FileItem {
  id: string;
  name: string;
  project: string;
  projectId: string;
  client: string;
  addedBy: string;
  addedDate: string;
  size: string;
}

export type ActivityType = 'proposal_approved' | 'project_created' | 'status_change' | 'file_uploaded' | 'team_added' | 'client_viewed';

export interface ActivityEntry {
  id: string;
  type: ActivityType;
  description: string;
  date: string;
  time: string;
  linkTo: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  date: string;
  by: string;
}

export interface ProjectActivity {
  id: string;
  action: string;
  date: string;
  time: string;
}

// ── Create/Mutation input types ──────────────────────────────

export interface CreateClientInput {
  company: string;
  contactName: string;
  email: string;
  notes?: string;
}

export interface CreateProposalInput {
  client: string;
  title: string;
  description: string;
  price: number;
  deadline: string;
  terms?: string;
}

export interface InviteTeamMemberInput {
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
}
