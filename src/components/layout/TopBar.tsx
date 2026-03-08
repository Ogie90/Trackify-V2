import { Search, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { AvatarStack } from '@/components/shared/AvatarStack';
import { Separator } from '@/components/ui/separator';
import { teamMembers } from '@/data/dummy-data';
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList,
  BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export function TopBar() {
  return (
    <header className="flex items-center gap-3 border-b px-4 py-3 md:px-6">
      <SidebarTrigger className="-ml-1" />

      <Breadcrumb className="hidden md:flex">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Client Work Overview</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex-1" />

      <div className="relative hidden w-72 md:block">
        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search..."
          className="h-9 border-0 bg-muted pl-8 text-sm focus-visible:ring-1"
        />
      </div>

      <div className="flex items-center gap-2.5">
        <Button variant="ghost" size="sm" className="hidden text-muted-foreground md:inline-flex">
          Manage
        </Button>
        <Button variant="ghost" size="sm" className="hidden text-muted-foreground md:inline-flex">
          Share
        </Button>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Create Proposal</span>
        </Button>
        <Separator orientation="vertical" className="hidden h-5 lg:block" />
        <AvatarStack members={teamMembers} max={3} className="hidden lg:flex" />
      </div>
    </header>
  );
}
