/**
 * Mock API service layer.
 * 
 * Each function returns a Promise, simulating async data fetching.
 * To connect a real backend, replace the implementations here —
 * all consumers use hooks from use-data.ts and won't need changes.
 */

import type {
  Client, Proposal, Project, TeamMember,
  Notification, FileItem, ActivityEntry,
  ProjectFile, ProjectActivity,
  CreateClientInput, CreateProposalInput, InviteTeamMemberInput,
  Status,
} from '@/types';

import {
  clients, proposals, projects, teamMembers,
  notifications, allFiles, activityLog,
  projectFiles, projectActivity, proposalActivity,
  pipelineData, activeProjectsChartData, pendingActionsData,
  weeklyActivityData, summaryStats,
} from '@/data/dummy-data';

// Small delay to simulate network (helps surface loading states in dev)
const delay = <T>(data: T, ms = 150): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

// ── Clients ──────────────────────────────────────────────────

export const getClients = () => delay([...clients]);

export const getClient = (id: string) =>
  delay(clients.find((c) => c.id === id) ?? null);

export const createClient = (input: CreateClientInput): Promise<Client> =>
  delay({
    id: crypto.randomUUID(),
    ...input,
    status: 'active' as const,
    activeProposals: 0,
    activeProjects: 0,
  });

// ── Proposals ────────────────────────────────────────────────

export const getProposals = () => delay([...proposals]);

export const getProposal = (id: string) =>
  delay(proposals.find((p) => p.id === id) ?? null);

export const createProposal = (input: CreateProposalInput): Promise<Proposal> =>
  delay({
    id: crypto.randomUUID(),
    proposalId: `PRO-${String(proposals.length + 1).padStart(3, '0')}`,
    ...input,
    terms: input.terms ?? '',
    sentDate: new Date().toISOString().split('T')[0],
    status: 'draft' as const,
  });

// ── Projects ─────────────────────────────────────────────────

export const getProjects = () => delay([...projects]);

export const getProject = (id: string) =>
  delay(projects.find((p) => p.id === id) ?? null);

export const updateProjectStatus = (id: string, status: Status): Promise<{ success: true }> =>
  delay({ success: true as const });

// ── Team ─────────────────────────────────────────────────────

export const getTeamMembers = () => delay([...teamMembers]);

export const inviteTeamMember = (input: InviteTeamMemberInput): Promise<{ success: true }> =>
  delay({ success: true as const });

export const deleteTeamMember = (id: string): Promise<{ success: true }> =>
  delay({ success: true as const });

// ── Notifications ────────────────────────────────────────────

export const getNotifications = () => delay([...notifications]);

// ── Files ────────────────────────────────────────────────────

export const getFiles = () => delay([...allFiles]);

// ── Activity ─────────────────────────────────────────────────

export const getActivityLog = () => delay([...activityLog]);

// ── Detail data ──────────────────────────────────────────────

export const getProjectFiles = () => delay([...projectFiles]);

export const getProjectActivity = () => delay([...projectActivity]);

export const getProposalActivity = () => delay([...proposalActivity]);

// ── Analytics ────────────────────────────────────────────────

export const getAnalytics = () =>
  delay({
    pipelineData,
    activeProjectsChartData,
    pendingActionsData,
    weeklyActivityData,
    summaryStats,
  });
