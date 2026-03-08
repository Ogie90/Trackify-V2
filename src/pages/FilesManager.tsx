import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { projects, teamMembers } from '@/data/dummy-data';
import { Search, Upload, Download, Trash2, Files } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { useToast } from '@/hooks/use-toast';

interface FileItem {
  id: string;
  name: string;
  project: string;
  projectId: string;
  client: string;
  addedBy: string;
  addedDate: string;
  size: string;
}

const allFiles: FileItem[] = [
  { id: '1', name: 'brand-guidelines-v2.pdf', project: 'Website Redesign', projectId: '1', client: 'Bloom Studio', addedBy: 'Sarah Chen', addedDate: '2025-03-05', size: '2.4 MB' },
  { id: '2', name: 'homepage-mockup.fig', project: 'Website Redesign', projectId: '1', client: 'Bloom Studio', addedBy: 'Marcus Webb', addedDate: '2025-03-06', size: '8.1 MB' },
  { id: '3', name: 'content-sitemap.xlsx', project: 'Website Redesign', projectId: '1', client: 'Bloom Studio', addedBy: 'Elena Rossi', addedDate: '2025-03-07', size: '340 KB' },
  { id: '4', name: 'logo-variations.ai', project: 'Brand Guidelines', projectId: '2', client: 'Northlane', addedBy: 'Marcus Webb', addedDate: '2025-03-02', size: '5.6 MB' },
  { id: '5', name: 'color-palette.pdf', project: 'Brand Guidelines', projectId: '2', client: 'Northlane', addedBy: 'James Liu', addedDate: '2025-03-03', size: '1.2 MB' },
  { id: '6', name: 'seo-report-draft.pdf', project: 'SEO Audit', projectId: '3', client: 'Elevate Dental', addedBy: 'Elena Rossi', addedDate: '2025-03-08', size: '3.8 MB' },
  { id: '7', name: 'keyword-research.csv', project: 'SEO Audit', projectId: '3', client: 'Elevate Dental', addedBy: 'Ana Torres', addedDate: '2025-03-07', size: '120 KB' },
  { id: '8', name: 'translation-glossary.xlsx', project: 'Translation Package', projectId: '4', client: 'GlobalText', addedBy: 'Sarah Chen', addedDate: '2025-03-04', size: '890 KB' },
  { id: '9', name: 'source-content-en.docx', project: 'Translation Package', projectId: '4', client: 'GlobalText', addedBy: 'James Liu', addedDate: '2025-03-05', size: '1.5 MB' },
  { id: '10', name: 'mood-board-final.pdf', project: 'Interior Concept', projectId: '5', client: 'Atelier Forma', addedBy: 'Marcus Webb', addedDate: '2025-02-15', size: '12.3 MB' },
];

const FilesManager = () => {
  const [search, setSearch] = useState('');
  const { toast } = useToast();

  const filtered = allFiles.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.project.toLowerCase().includes(search.toLowerCase()) ||
      f.client.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Files</h1>
            <p className="text-sm text-muted-foreground">{allFiles.length} files across all projects</p>
          </div>
        </div>

        {/* Upload zone */}
        <Card className="border-dashed border-2 p-8 text-center">
          <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">Drag & drop files here or click to upload</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => toast({ title: 'Upload', description: 'File upload is presentational only.' })}>
            Choose Files
          </Button>
        </Card>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search files by name, project, or client…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">File Name</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground sm:table-cell">Project</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground md:table-cell">Client</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground lg:table-cell">Added By</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground sm:table-cell">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Size</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((f) => (
                <tr key={f.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/50">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{f.name}</td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">{f.project}</td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground md:table-cell">{f.client}</td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground lg:table-cell">{f.addedBy}</td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">{f.addedDate}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{f.size}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ title: 'Downloaded', description: f.name })}>
                        <Download className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => toast({ title: 'Deleted', description: f.name, variant: 'destructive' })}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <EmptyState
              icon={Files}
              title="No files yet"
              description="Upload your first file to get started."
              actionLabel="Upload File"
              onAction={() => toast({ title: 'Upload', description: 'File upload is presentational only.' })}
            />
          )}
        </div>
      </div>
    </AppShell>
  );
};

export default FilesManager;
