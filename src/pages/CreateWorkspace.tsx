import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload } from 'lucide-react';

const CreateWorkspace = () => {
  const navigate = useNavigate();
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/onboarding');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-base font-semibold text-foreground">Trackify</span>
        </Link>

        <span className="mt-6 inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          Step 1 of 1 — Workspace setup
        </span>

        <h1 className="mt-4 text-2xl font-bold text-foreground">Create your workspace</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Set up your workspace to start managing client proposals, projects, and files.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <Label htmlFor="company">Company name</Label>
            <Input id="company" placeholder="Acme Agency" required />
          </div>

          <div className="space-y-1.5">
            <Label>Business type</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select your business type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="agency">Agency</SelectItem>
                <SelectItem value="studio">Studio</SelectItem>
                <SelectItem value="freelancer">Freelancer</SelectItem>
                <SelectItem value="consultancy">Consultancy</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Team size</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="How big is your team?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Just me</SelectItem>
                <SelectItem value="2-5">2–5</SelectItem>
                <SelectItem value="6-15">6–15</SelectItem>
                <SelectItem value="16-50">16–50</SelectItem>
                <SelectItem value="50+">50+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Company logo <span className="font-normal text-muted-foreground">(optional)</span></Label>
            <label
              htmlFor="logo-upload"
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-input p-4 transition-colors hover:bg-muted/50"
            >
              {logoPreview ? (
                <img src={logoPreview} alt="Logo preview" className="h-10 w-10 rounded-lg object-cover" />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <Upload className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-foreground">
                  {logoPreview ? 'Change logo' : 'Upload a logo'}
                </p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to 2 MB</p>
              </div>
              <input id="logo-upload" type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
            </label>
          </div>

          <Button type="submit" className="w-full">Create Workspace</Button>
        </form>
      </div>
    </div>
  );
};

export default CreateWorkspace;
