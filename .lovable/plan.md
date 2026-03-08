

# Landing Page + Auth Screens — Implementation

## 10 Files to Create/Modify

### 1. `src/App.tsx` — Update routes
- `/` → Landing, `/signup` → Signup, `/login` → Login, `/dashboard` → existing Index

### 2. `src/components/layout/AppSidebar.tsx` — Fix dashboard link
- Change Dashboard nav url from `/` to `/dashboard`

### 3. `src/components/landing/Navbar.tsx`
- Sticky white nav: Trackify logo left, Features/Pricing links center, Login (ghost) + "Start Free" (primary) right
- Links to `/login` and `/signup`

### 4. `src/components/landing/Footer.tsx`
- Minimal footer: logo, link columns (Product, Company), copyright

### 5. `src/components/landing/DashboardMockup.tsx`
- Static Tailwind-only mockup of Trackify dashboard
- **5 mini kanban columns** labeled Draft, Approval, In Progress, Waiting, Done — each with 1-2 skeleton cards with colored left borders and gray text lines
- Mini sidebar hint on left with nav dot items
- Mini top bar with search placeholder and button shapes
- Rounded-2xl container with shadow, looks like a real product screenshot
- Reused in hero and auth screens

### 6. `src/components/landing/FeatureCard.tsx`
- Icon + title + description, rounded-2xl card

### 7. `src/components/landing/PricingCard.tsx`
- Plan name, price, feature list with checkmarks, CTA button
- Pro tier gets highlighted border/badge

### 8. `src/pages/Landing.tsx`
**Sections:**
- **Hero**: Pill badge "Now in beta — try it free", headline **"Run client work from proposal to delivery in one place"**, subtitle, two CTAs: "Start Free" → `/signup`, **"See how it works" → smooth scroll to `#workflow` section**, DashboardMockup below
- **Social proof**: "Built for agencies, studios, and service teams" + gray placeholder logo shapes
- **Features grid (5 cards)**: Proposal Pipeline, Client Approvals, Project Tracking, File Collaboration, Waiting on Client — with `id="features"`
- **Workflow section** (`id="workflow"`): 4 steps — Create Proposal → Get Approval → Track Project → Deliver & Close
- **Pricing** (`id="pricing"`): 2 tiers — Free and Pro
- **Final CTA**: "Ready to streamline your client work?" + Start Free
- **Footer**

### 9. `src/pages/Signup.tsx`
- Split layout: left = form card (Name, Email, Password, Google button), right = dark panel with DashboardMockup (small) + 3 benefit bullets
- Link to `/login`

### 10. `src/pages/Login.tsx`
- Same split layout, Email + Password + Google button
- Right panel reuses DashboardMockup + benefits
- Links to `/signup` and forgot password (presentational)

## Key Details
- DashboardMockup shows 5 workflow columns (not 3 generic columns) to reflect Trackify's actual pipeline
- "See how it works" uses `onClick` with `document.getElementById('workflow').scrollIntoView({ behavior: 'smooth' })`
- All forms are presentational — no auth backend
- Same design tokens throughout: Inter, black primary, status colors, rounded cards

