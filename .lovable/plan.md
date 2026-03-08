

# Create Workspace Screen — Implementation Plan

## 3 Files

### 1. Create `src/pages/CreateWorkspace.tsx`
Centered card layout with:
- Trackify logo at top (links to `/`)
- Pill label: **"Step 1 of 1 — Workspace setup"**
- Title: **"Create your workspace"**
- Helper text: **"Set up your workspace to start managing client proposals, projects, and files."**
- Form fields:
  - **Company name** — required text input
  - **Business type** — Select dropdown (Agency, Studio, Freelancer, Consultancy, Other)
  - **Team size** — Select dropdown (Just me, 2-5, 6-15, 16-50, 50+)
  - **Company logo** — optional, dashed border upload area with preview thumbnail, clearly labeled "(optional)"
- CTA: "Create Workspace" button → navigates to `/dashboard`
- All presentational, no backend

### 2. Modify `src/App.tsx`
- Import CreateWorkspace, add route: `/create-workspace`

### 3. Modify `src/pages/Signup.tsx`
- Add `useNavigate`, on form submit call `navigate('/create-workspace')` so the flow is: Signup → Workspace Setup → Dashboard

