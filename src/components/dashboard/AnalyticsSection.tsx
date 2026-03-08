import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { MetricCard } from './MetricCard';
import {
  pipelineData, activeProjectsChartData,
  pendingActionsData, weeklyActivityData,
} from '@/data/dummy-data';

function ProposalPipeline() {
  const total = pipelineData.draft + pipelineData.approval + pipelineData.approved;
  const segments = [
    { value: pipelineData.draft, color: 'hsl(var(--status-draft))', label: 'Draft' },
    { value: pipelineData.approval, color: 'hsl(var(--status-approval))', label: 'Awaiting' },
    { value: pipelineData.approved, color: 'hsl(var(--status-completed))', label: 'Approved' },
  ];

  return (
    <MetricCard title="Proposal Pipeline" subtitle={`${total} total proposals`}>
      <div className="mb-3 h-3 flex overflow-hidden rounded-full">
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="transition-all duration-300"
            style={{ width: `${(seg.value / total) * 100}%`, backgroundColor: seg.color }}
          />
        ))}
      </div>
      <div className="flex gap-4">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: seg.color }} />
            <span className="text-xs text-muted-foreground">{seg.label}</span>
            <span className="text-xs font-medium text-foreground">{seg.value}</span>
          </div>
        ))}
      </div>
    </MetricCard>
  );
}

function ActiveProjects() {
  return (
    <MetricCard title="Active Projects" subtitle="Last 7 weeks">
      <div className="h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={activeProjectsChartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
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
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Area type="monotone" dataKey="progress" stroke="hsl(var(--status-progress))" fill="url(#gradProgress)" strokeWidth={2} />
            <Area type="monotone" dataKey="waiting" stroke="hsl(var(--status-waiting))" fill="url(#gradWaiting)" strokeWidth={2} />
            <Area type="monotone" dataKey="completed" stroke="hsl(var(--status-completed))" fill="url(#gradCompleted)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </MetricCard>
  );
}

function PendingActions() {
  return (
    <MetricCard title="Pending Client Actions" subtitle="Requires response">
      <div className="h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={pendingActionsData} layout="vertical" margin={{ top: 5, right: 5, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} width={75} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </MetricCard>
  );
}

function WeeklyActivity() {
  return (
    <MetricCard title="Weekly Activity" subtitle="This week">
      <div className="h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={weeklyActivityData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Line type="monotone" dataKey="uploads" stroke="hsl(var(--status-progress))" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="approvals" stroke="hsl(var(--status-approval))" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="completed" stroke="hsl(var(--status-completed))" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </MetricCard>
  );
}

export function AnalyticsSection() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <ProposalPipeline />
      <ActiveProjects />
      <PendingActions />
      <WeeklyActivity />
    </div>
  );
}
