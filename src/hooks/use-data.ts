import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '@/services/api';
import type { CreateClientInput, CreateProposalInput, InviteTeamMemberInput, Status } from '@/types';

// ── Clients ──────────────────────────────────────────────────

export const useClients = () =>
  useQuery({ queryKey: ['clients'], queryFn: api.getClients });

export const useClient = (id: string) =>
  useQuery({ queryKey: ['clients', id], queryFn: () => api.getClient(id) });

export const useCreateClient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateClientInput) => api.createClient(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['clients'] }),
  });
};

// ── Proposals ────────────────────────────────────────────────

export const useProposals = () =>
  useQuery({ queryKey: ['proposals'], queryFn: api.getProposals });

export const useProposal = (id: string) =>
  useQuery({ queryKey: ['proposals', id], queryFn: () => api.getProposal(id) });

export const useCreateProposal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateProposalInput) => api.createProposal(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['proposals'] }),
  });
};

// ── Projects ─────────────────────────────────────────────────

export const useProjects = () =>
  useQuery({ queryKey: ['projects'], queryFn: api.getProjects });

export const useProject = (id: string) =>
  useQuery({ queryKey: ['projects', id], queryFn: () => api.getProject(id) });

export const useUpdateProjectStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Status }) => api.updateProjectStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  });
};

// ── Team ─────────────────────────────────────────────────────

export const useTeamMembers = () =>
  useQuery({ queryKey: ['teamMembers'], queryFn: api.getTeamMembers });

export const useInviteTeamMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: InviteTeamMemberInput) => api.inviteTeamMember(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['teamMembers'] }),
  });
};

export const useDeleteTeamMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteTeamMember(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['teamMembers'] }),
  });
};

// ── Notifications ────────────────────────────────────────────

export const useNotifications = () =>
  useQuery({ queryKey: ['notifications'], queryFn: api.getNotifications });

// ── Files ────────────────────────────────────────────────────

export const useFiles = () =>
  useQuery({ queryKey: ['files'], queryFn: api.getFiles });

// ── Activity ─────────────────────────────────────────────────

export const useActivityLog = () =>
  useQuery({ queryKey: ['activity'], queryFn: api.getActivityLog });

// ── Analytics ────────────────────────────────────────────────

export const useAnalytics = () =>
  useQuery({ queryKey: ['analytics'], queryFn: api.getAnalytics });
