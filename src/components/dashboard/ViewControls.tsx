import { Filter } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

export function ViewControls() {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Tabs defaultValue="board">
        <TabsList className="bg-muted/60 p-1 rounded-lg">
          <TabsTrigger value="board" className="rounded-md px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-150">Board</TabsTrigger>
          <TabsTrigger value="list" className="rounded-md px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-150">List</TabsTrigger>
          <TabsTrigger value="calendar" className="rounded-md px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-150">Calendar</TabsTrigger>
          <TabsTrigger value="timeline" className="rounded-md px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-150">Timeline</TabsTrigger>
        </TabsList>
      </Tabs>
      <Button variant="outline" size="sm" className="gap-1.5 self-start">
        <Filter className="h-3.5 w-3.5" />
        Filter
      </Button>
    </div>
  );
}
