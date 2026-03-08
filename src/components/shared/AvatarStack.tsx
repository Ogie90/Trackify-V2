import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { TeamMember } from '@/data/dummy-data';

interface AvatarStackProps {
  members: TeamMember[];
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export function AvatarStack({ members, max = 3, size = 'sm', className }: AvatarStackProps) {
  const visible = members.slice(0, max);
  const overflow = members.length - max;
  const sizeClass = size === 'sm' ? 'h-7 w-7 text-[10px]' : 'h-8 w-8 text-xs';

  return (
    <div className={cn('flex -space-x-2', className)}>
      {visible.map((member) => (
        <Avatar key={member.id} className={cn(sizeClass, 'border-2 border-card')}>
          <AvatarFallback className={cn(member.color, 'text-white font-medium', sizeClass)}>
            {member.initials}
          </AvatarFallback>
        </Avatar>
      ))}
      {overflow > 0 && (
        <Avatar className={cn(sizeClass, 'border-2 border-card')}>
          <AvatarFallback className={cn('bg-muted text-muted-foreground font-medium', sizeClass)}>
            +{overflow}
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
