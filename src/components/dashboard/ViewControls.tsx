import { Filter } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

export function ViewControls() {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Tabs defaultValue="board">
        <TabsList>
          <TabsTrigger value="board" className="transition-all duration-150">Board</TabsTrigger>
          <TabsTrigger value="list" className="transition-all duration-150">List</TabsTrigger>
          <TabsTrigger value="calendar" className="transition-all duration-150">Calendar</TabsTrigger>
          <TabsTrigger value="timeline" className="transition-all duration-150">Timeline</TabsTrigger>
        </TabsList>
      </Tabs>
      <Button variant="outline" size="sm" className="gap-1.5 self-start">
        <Filter className="h-3.5 w-3.5" />
        Filter
      </Button>
    </div>
  );
}
