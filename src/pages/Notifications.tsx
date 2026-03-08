import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNotifications } from '@/hooks/use-data';
import type { NotificationType } from '@/types';
import { FileText, Clock, Upload, AlertCircle, Check, Bell } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';
import { cn } from '@/lib/utils';

const typeConfig: Record<NotificationType, { icon: typeof FileText; colorClass: string }> = {
  proposal_approved: { icon: FileText, colorClass: 'text-status-completed' },
  proposal_needs_review: { icon: FileText, colorClass: 'text-status-approval' },
  project_waiting: { icon: Clock, colorClass: 'text-status-waiting' },
  file_uploaded: { icon: Upload, colorClass: 'text-primary' },
  client_overdue: { icon: AlertCircle, colorClass: 'text-destructive' },
};

const Notifications = () => {
  const navigate = useNavigate();
  const { data: initialNotifications, isLoading, error, refetch } = useNotifications();
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  if (isLoading) return <AppShell><PageSkeleton /></AppShell>;
  if (error) return <AppShell><ErrorState onRetry={() => refetch()} /></AppShell>;

  const notifications = (initialNotifications ?? []).map((n) => ({
    ...n,
    read: n.read || readIds.has(n.id),
  }));

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => setReadIds((prev) => new Set(prev).add(id));
  const markAllAsRead = () => setReadIds(new Set(notifications.map((n) => n.id)));

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up'}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <Check className="h-3.5 w-3.5 mr-1.5" />Mark all as read
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <EmptyState icon={Bell} title="No notifications" description="You're all caught up — nothing to see here." />
        ) : (
          <Card className="divide-y divide-border">
            {notifications.map((notification) => {
              const config = typeConfig[notification.type];
              const Icon = config.icon;
              return (
                <div
                  key={notification.id}
                  className={cn(
                    'flex items-start gap-4 px-5 py-4 cursor-pointer transition-colors hover:bg-muted/50',
                    !notification.read && 'border-l-2 border-l-primary bg-primary/[0.02]'
                  )}
                  onClick={() => { markAsRead(notification.id); navigate(notification.link); }}
                >
                  <div className={cn('mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted', config.colorClass)}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={cn('text-sm font-medium', !notification.read ? 'text-foreground' : 'text-muted-foreground')}>{notification.title}</p>
                      {!notification.read && <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{notification.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] text-muted-foreground">{notification.timestamp}</span>
                    {!notification.read && (
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => { e.stopPropagation(); markAsRead(notification.id); }}>
                        <Check className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </Card>
        )}
      </div>
    </AppShell>
  );
};

export default Notifications;
