import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { AvatarStack } from '@/components/shared/AvatarStack';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { projects, proposals, type Status } from '@/data/dummy-data';
import { ArrowLeft, FileText, Upload, Clock, RefreshCw, Calendar, Files, Activity } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const availableStatuses: { value: Status; label: string }[] = [
  { value: 'progress', label: 'In Progress' },
  { value: 'waiting', label: 'Waiting on Client' },
  { value: 'completed', label: 'Completed' },
];

const dummyFiles = [
  { id: '1', name: 'brand-guidelines-v2.pdf', date: '2025-03-05', by: 'Sarah Chen' },
  { id: '2', name: 'homepage-mockup.fig', date: '2025-03-06', by: 'Marcus Webb' },
  { id: '3', name: 'content-sitemap.xlsx', date: '2025-03-07', by: 'Elena Rossi' },
];

const dummyActivity = [
  { id: '1', action: 'Project created from proposal', date: '2025-03-01', time: '10:00 AM' },
  { id: '2', action: 'Status changed to In Progress', date: '2025-03-05', time: '9:30 AM' },
  { id: '3', action: 'File uploaded: brand-guidelines-v2.pdf', date: '2025-03-05', time: '2:00 PM' },
  { id: '4', action: 'File uploaded: homepage-mockup.fig', date: '2025-03-06', time: '11:15 AM' },
  { id: '5', action: 'Team member added: Elena Rossi', date: '2025-03-07', time: '8:45 AM' },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const project = projects.find((p) => p.id === id);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<Status>('progress');
  const [statusNote, setStatusNote] = useState('');

  if (!project) {
    return (
      <AppShell>
        <div className="py-20 text-center text-muted-foreground">Project not found.</div>
      </AppShell>
    );
  }

  const linkedProposal = proposals.find((p) => p.id === project.proposalId);

  const handleStatusChange = () => {
    toast({
      title: 'Status updated',
      description: `Project status changed to "${availableStatuses.find((s) => s.value === newStatus)?.label}".`,
    });
    setStatusDialogOpen(false);
    setStatusNote('');
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Back */}
        <Button variant="ghost" size="sm" asChild>
          <Link to="/projects"><ArrowLeft className="mr-1.5 h-3.5 w-3.5" />Back to Projects</Link>
        </Button>

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">{project.title}</h1>
              <StatusBadge status={project.stage} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>
            {linkedProposal && (
              <Link to={`/proposals/${linkedProposal.id}`} className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <FileText className="h-3 w-3" />
                {linkedProposal.proposalId} — {linkedProposal.title}
              </Link>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => { setNewStatus(project.stage); setStatusDialogOpen(true); }}>
              <RefreshCw className="mr-2 h-4 w-4" />Change Status
            </Button>
          </div>
        </div>

        {/* Team */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">Team:</span>
          <AvatarStack members={project.team} />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview" className="gap-1.5"><Calendar className="h-3.5 w-3.5" />Overview</TabsTrigger>
            <TabsTrigger value="files" className="gap-1.5"><Files className="h-3.5 w-3.5" />Files ({project.fileCount})</TabsTrigger>
            <TabsTrigger value="activity" className="gap-1.5"><Activity className="h-3.5 w-3.5" />Activity</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="p-5">
                <p className="text-xs text-muted-foreground">Start Date</p>
                <p className="mt-1 text-sm font-medium text-foreground">{project.startDate}</p>
              </Card>
              <Card className="p-5">
                <p className="text-xs text-muted-foreground">Due Date</p>
                <p className="mt-1 text-sm font-medium text-foreground">{project.dueDate}</p>
              </Card>
              <Card className="p-5">
                <p className="text-xs text-muted-foreground">Last Update</p>
                <p className="mt-1 text-sm font-medium text-foreground">{project.lastUpdate}</p>
              </Card>
            </div>

            {project.waitingReason && (
              <Card className="mt-4 border-status-waiting/30 bg-status-waiting/5 p-5">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-status-waiting" />
                  <p className="text-sm font-medium text-status-waiting">Waiting on Client</p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{project.waitingReason}</p>
              </Card>
            )}

            {/* Status Timeline */}
            <Card className="mt-4 p-5">
              <h2 className="text-sm font-semibold text-foreground mb-4">Status Timeline</h2>
              <div className="flex items-center gap-2">
                {(['draft', 'approval', 'approved', 'progress', 'waiting', 'completed'] as Status[]).map((status, i) => (
                  <div key={status} className="flex items-center gap-2">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-medium ${
                      status === project.stage
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {i + 1}
                    </div>
                    {i < 5 && <div className="h-px w-4 bg-border" />}
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Files Tab */}
          <TabsContent value="files" className="mt-4 space-y-4">
            {/* Upload zone */}
            <Card className="border-dashed border-2 p-8 text-center">
              <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">Drag & drop files here or click to upload</p>
              <Button variant="outline" size="sm" className="mt-3">Choose Files</Button>
            </Card>

            {/* File list */}
            <div className="overflow-hidden rounded-xl border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">File</th>
                    <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground sm:table-cell">Added By</th>
                    <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground md:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {dummyFiles.map((f) => (
                    <tr key={f.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/50">
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{f.name}</td>
                      <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">{f.by}</td>
                      <td className="hidden px-4 py-3 text-sm text-muted-foreground md:table-cell">{f.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="mt-4">
            <Card className="p-5">
              <div className="space-y-4">
                {dummyActivity.map((entry) => (
                  <div key={entry.id} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground">{entry.action}</p>
                      <p className="text-[11px] text-muted-foreground">{entry.date} · {entry.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Change Status Dialog */}
      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Project Status</DialogTitle>
            <DialogDescription>
              Current status: <StatusBadge status={project.stage} className="ml-1" />
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <RadioGroup value={newStatus} onValueChange={(v) => setNewStatus(v as Status)}>
              {availableStatuses.map((s) => (
                <div key={s.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={s.value} id={s.value} />
                  <Label htmlFor={s.value}>{s.label}</Label>
                </div>
              ))}
            </RadioGroup>

            <div>
              <Label htmlFor="status-note" className="text-xs text-muted-foreground">Note (optional)</Label>
              <Textarea
                id="status-note"
                placeholder="Add a note about this status change…"
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleStatusChange}>Update Status</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
};

export default ProjectDetail;
