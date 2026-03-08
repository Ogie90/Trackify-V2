import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { PublicRoute } from "@/components/auth/PublicRoute";
import Landing from "./pages/Landing";
import Index from "./pages/Index";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import CreateWorkspace from "./pages/CreateWorkspace";
import Onboarding from "./pages/Onboarding";
import AddClient from "./pages/AddClient";
import Clients from "./pages/Clients";
import ClientDetail from "./pages/ClientDetail";
import Proposals from "./pages/Proposals";
import ProposalDetail from "./pages/ProposalDetail";
import ClientProposalView from "./pages/ClientProposalView";
import CreateProposal from "./pages/CreateProposal";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import FilesManager from "./pages/FilesManager";
import WaitingOnClient from "./pages/WaitingOnClient";
import Activity from "./pages/Activity";
import ClientProjectView from "./pages/ClientProjectView";
import ClientFilesView from "./pages/ClientFilesView";
import ClientPendingActions from "./pages/ClientPendingActions";
import Notifications from "./pages/Notifications";
import Billing from "./pages/Billing";
import Settings from "./pages/Settings";
import TeamMembers from "./pages/TeamMembers";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Unprotected */}
            <Route path="/" element={<Landing />} />
            <Route path="/proposals/:id/review" element={<ClientProposalView />} />
            <Route path="/projects/:id/client-view" element={<ClientProjectView />} />
            <Route path="/projects/:id/client-files" element={<ClientFilesView />} />

            {/* Public — redirect to /dashboard if already authenticated */}
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            {/* Protected — redirect to /login if unauthenticated */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Index />} />
              <Route path="/create-workspace" element={<CreateWorkspace />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/add-client" element={<AddClient />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/clients/:id" element={<ClientDetail />} />
              <Route path="/clients/:clientId/actions" element={<ClientPendingActions />} />
              <Route path="/proposals" element={<Proposals />} />
              <Route path="/proposals/new" element={<CreateProposal />} />
              <Route path="/proposals/:id" element={<ProposalDetail />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/files" element={<FilesManager />} />
              <Route path="/waiting" element={<WaitingOnClient />} />
              <Route path="/activity" element={<Activity />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/settings/team" element={<TeamMembers />} />
            </Route>

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
