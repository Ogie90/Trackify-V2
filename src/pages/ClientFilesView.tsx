import { useParams, Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/data/dummy-data';
import { Download, FileText, ArrowLeft } from 'lucide-react';

const dummyFiles = [
  { id: '1', name: 'brand-guidelines', version: 'v2', ext: 'pdf', date: '2025-03-07', size: '2.4 MB' },
  { id: '2', name: 'homepage-mockup', version: 'v3', ext: 'fig', date: '2025-03-06', size: '8.1 MB' },
  { id: '3', name: 'content-sitemap', version: null, ext: 'xlsx', date: '2025-03-05', size: '340 KB' },
  { id: '4', name: 'logo-assets', version: 'v1', ext: 'zip', date: '2025-03-03', size: '12.6 MB' },
  { id: '5', name: 'project-brief', version: null, ext: 'pdf', date: '2025-02-28', size: '1.1 MB' },
];

const ClientFilesView = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Project not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-base font-semibold text-foreground">Trackify</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="space-y-6">
          <div>
            <Link
              to={`/projects/${id}/client-view`}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to project
            </Link>
            <p className="text-sm text-muted-foreground mb-1">Files for</p>
            <h1 className="text-2xl font-bold text-foreground">{project.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{dummyFiles.length} files shared with you</p>
          </div>

          <Card className="divide-y divide-border">
            {dummyFiles.map((file, index) => (
              <div key={file.id} className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {file.name}.{file.ext}
                      </p>
                      {file.version && (
                        <span className="text-[11px] font-medium text-muted-foreground bg-muted rounded px-1.5 py-0.5">
                          {file.version}
                        </span>
                      )}
                      {index === 0 && (
                        <Badge variant="secondary" className="text-[10px] bg-status-approved/10 text-status-approved border-0 px-1.5 py-0">
                          Latest
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Added {file.date} · {file.size}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Download className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ClientFilesView;
