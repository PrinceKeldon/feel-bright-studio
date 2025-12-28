import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import MoodSelector from "./pages/MoodSelector";
import ActivityGenerator from "./pages/ActivityGenerator";
import History from "./pages/History";
import Dashboard from "./pages/Dashboard";
import ChildAnalytics from "./pages/ChildAnalytics";
import Auth from "./pages/Auth";
import Resources from "./pages/Resources";
import Pricing from "./pages/Pricing";
import NotFound from "./pages/NotFound";
import EmotionActivityBrowser from "./components/EmotionActivityBrowser";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/mood-selector" element={<MoodSelector />} />
            <Route path="/activity" element={<ActivityGenerator />} />
            <Route path="/emotions" element={<EmotionActivityBrowser />} />
            <Route path="/history" element={<History />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/child/:childId/analytics" element={<ChildAnalytics />} />
            <Route path="/child/:childId" element={<Navigate to="/dashboard" replace />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
