
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PhishingDefense from "./pages/PhishingDefense";
import PasswordFortress from "./pages/PasswordFortress";
import SecurityTrivia from "./pages/SecurityTrivia";
import LearnMore from "./pages/LearnMore";
import NotFound from "./pages/NotFound";
import NetworkDefense from "./pages/NetworkDefense";
import ScamMessageChecker from "./pages/ScamMessageChecker";
import WifiChecker from "./pages/WifiChecker";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/phishing" element={<PhishingDefense />} />
          <Route path="/password" element={<PasswordFortress />} />
          <Route path="/network" element={<NetworkDefense />} />
          <Route path="/trivia" element={<SecurityTrivia />} />
          <Route path="/learn" element={<LearnMore />} />
          <Route path="/scam-checker" element={<ScamMessageChecker />} />
          <Route path="/wifi-checker" element={<WifiChecker />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
