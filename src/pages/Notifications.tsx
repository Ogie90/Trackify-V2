import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Clock, Upload, AlertCircle, Check, Bell } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { cn } from '@/lib/utils';

type NotificationType = 'proposal_approved' | 'proposal_needs_review' | 'project_waiting' | 'file_uploaded' | 'client_overdue';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  link: string;
}

const typeConfig: Record<NotificationType, { icon: typeof FileText; colorClass: string }> = {
  proposal_approved: { icon: FileText, colorClass: 'text-status-completed' },
  proposal_needs_review: { icon: FileText, colorClass: 'text-status-approval' },
  project_waiting: { icon: Clock, colorClass: 'text-status-waiting' },
  file_uploaded: { icon: Upload, colorClass: 'text-primary' },
  client_overdue: { icon: AlertCircle, colorClass: 'text-destructive' },
};

const initialNotifications: Notification[] = [
  {
    id: '1',
    type: 'proposal_approved',
    title: 'Proposal Approved',
    description: 'Sarah Chen approved "Website Redesign Proposal"',
    timestamp: '2 hours ago',
    read: false,
    link: '/proposals/1',
  },
  {
    id: '2',
    type: 'project_waiting',
    title: 'Waiting on Client',
    description: '"Brand Identity" moved to Waiting on Client — review needed from Acme Corp',
    timestamp: '4 hours ago',
    read: false,
    link: '/projects/2',
  },
  {
    id: '3',
    type: 'file_uploaded',
    title: 'File Uploaded for Review',
    description: 'New file "homepage-mockup-v3.fig" uploaded to Website Redesign',
    timestamp: '6 hours ago',
    read: false,
    link: '/projects/1',
  },
  {
    id: '4',
    type: 'client_overdue',
    title: 'Client Response Overdue',
    description: 'TechVentures has not responded to "App Development Proposal" for 5 days',
    timestamp: '1 day ago',
    read: true,
    link: '/proposals/3',
  },
  {
    id: '5',
    type: 'proposal_needs_review',
    title: 'Needs Review',
    description: '"SEO Audit Proposal" is awaiting approval from NovaTech',
    timestamp: '2 days ago',
    read: true,
    link: '/proposals/2',
  },
  {
    id: '6',
    type: 'project_waiting',
    title: 'Waiting on Client',
    description: '"E-commerce Platform" needs client feedback on the checkout flow',
    timestamp: '3 days ago',
    read: true,
    link: '/projects/3',
  },
];

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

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
              <Check className="h-3.5 w-3.5 mr-1.5" />
              Mark all as read
            </Button>
          )}
        </div>

        {notifications.length === 0 || notifications.every((n) => n.read) ? (
          notifications.length === 0 ? (
            <EmptyState icon={Bell} title="No notifications" description="You're all caught up — nothing to see here." />
          ) : null
        ) : null}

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
                onClick={() => {
                  markAsRead(notification.id);
                  navigate(notification.link);
                }}
              >
                <div className={cn('mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted', config.colorClass)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={cn('text-sm font-medium', !notification.read ? 'text-foreground' : 'text-muted-foreground')}>
                      {notification.title}
                    </p>
                    {!notification.read && (
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{notification.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] text-muted-foreground">{notification.timestamp}</span>
                  {!notification.read && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={(e) => {
                        e.stopPropagation();
                        markAsRead(notification.id);
                      }}
                    >
                      <Check className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </AppShell>
  );
};

export default Notifications;
