import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background p-3 md:p-4">
      <div className="mx-auto min-h-[calc(100vh-1.5rem)] overflow-hidden rounded-[24px] bg-card shadow-sm md:min-h-[calc(100vh-2rem)]">
        <SidebarProvider>
          <div className="flex min-h-[calc(100vh-1.5rem)] w-full md:min-h-[calc(100vh-2rem)]">
            <AppSidebar />
            <SidebarInset className="flex-1 flex flex-col overflow-hidden">
              <TopBar />
              <main className="flex-1 overflow-y-auto p-4 md:p-6">
                {children}
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </div>
    </div>
  );
}
