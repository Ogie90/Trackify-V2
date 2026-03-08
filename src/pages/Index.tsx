import { AppShell } from '@/components/layout/AppShell';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { AnalyticsSection } from '@/components/dashboard/AnalyticsSection';
import { ViewControls } from '@/components/dashboard/ViewControls';
import { KanbanBoard } from '@/components/dashboard/KanbanBoard';

const Index = () => {
  return (
    <AppShell>
      <DashboardHeader />
      <AnalyticsSection />
      <ViewControls />
      <KanbanBoard />
    </AppShell>
  );
};

export default Index;
