import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { MetricCard } from './MetricCard';
import { useAnalytics } from '@/hooks/use-data';

function ProposalPipeline({ data }: { data: { draft: number; approval: number; approved: number } }) {
  const total = data.draft + data.approval + data.approved;
  const segments = [
    { value: data.draft, color: 'hsl(var(--status-draft))', label: 'Draft' },
    { value: data.approval, color: 'hsl(var(--status-approval))', label: 'Awaiting' },
    { value: data.approved, color: 'hsl(var(--status-completed))', label: 'Approved' },
  ];

  return (
    <MetricCard title="Proposal Pipeline" subtitle={`${total} total proposals`} value={total}>
      <div className="mb-4 h-3 flex overflow-hidden rounded-full">
        {segments.map((seg) => (
          <div key={seg.label} className="transition-all duration-300" style={{ width: `${(seg.value / total) * 100}%`, backgroundColor: seg.color }} />
        ))}
      </div>
      <div className="flex gap-5">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: seg.color }} />
            <span className="text-xs text-muted-foreground">{seg.label}</span>
            <span className="text-xs font-semibold text-foreground">{seg.value}</span>
          </div>
        ))}
      </div>
    </MetricCard>
  );
}

function ActiveProjects({ data }: { data: { week: string; progress: number; waiting: number; completed: number }[] }) {
  return (
    <MetricCard title="Active Projects" subtitle="Last 7 weeks" value={18}>
      <div className="h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradProgress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--status-progress))" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(var(--status-progress))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradWaiting" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--status-waiting))" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(var(--status-waiting))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--status-completed))" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(var(--status-completed))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="week" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
            <Area type="natural" dataKey="progress" stroke="hsl(var(--status-progress))" fill="url(#gradProgress)" strokeWidth={2} />
            <Area type="natural" dataKey="waiting" stroke="hsl(var(--status-waiting))" fill="url(#gradWaiting)" strokeWidth={2} />
            <Area type="natural" dataKey="completed" stroke="hsl(var(--status-completed))" fill="url(#gradCompleted)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </MetricCard>
  );
}

function PendingActions({ data }: { data: { name: string; value: number; fill: string }[] }) {
  return (
    <MetricCard title="Pending Client Actions" subtitle="Requires response" value={10}>
      <div className="h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 5, left: 10, bottom: 0 }}>
            <XAxis type="number" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fontWeight: 500 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} width={75} />
            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </MetricCard>
  );
}

function WeeklyActivity({ data }: { data: { day: string; uploads: number; approvals: number; completed: number }[] }) {
  return (
    <MetricCard title="Weekly Activity" subtitle="This week" value={42}>
      <div className="h-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
            <Line type="monotone" dataKey="uploads" stroke="hsl(var(--status-progress))" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="approvals" stroke="hsl(var(--status-approval))" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="completed" stroke="hsl(var(--status-completed))" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex gap-4">
        <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-status-progress" /><span className="text-[10px] text-muted-foreground">Uploads</span></div>
        <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-status-approval" /><span className="text-[10px] text-muted-foreground">Approvals</span></div>
        <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-status-completed" /><span className="text-[10px] text-muted-foreground">Completed</span></div>
      </div>
    </MetricCard>
  );
}

export function AnalyticsSection() {
  const { data: analytics } = useAnalytics();

  if (!analytics) return null;

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <ProposalPipeline data={analytics.pipelineData} />
      <ActiveProjects data={analytics.activeProjectsChartData} />
      <PendingActions data={analytics.pendingActionsData} />
      <WeeklyActivity data={analytics.weeklyActivityData} />
    </div>
  );
}
