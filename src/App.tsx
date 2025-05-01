
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PhishingDefense from "./pages/PhishingDefense";
import PasswordFortress from "./pages/PasswordFortress";
import LearnMore from "./pages/LearnMore";
import NotFound from "./pages/NotFound";
import ScamMessageChecker from "./pages/ScamMessageChecker";
import CyberAwarenessGame from "./pages/CyberAwarenessGame";
import Login from "./pages/Login";
import CyberSecurityChatbot from "./pages/CyberSecurityChatbot";
import DigitalSafetyQuiz from "./pages/DigitalSafetyQuiz";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/phishing" element={<PhishingDefense />} />
          <Route path="/password" element={<PasswordFortress />} />
          <Route path="/learn" element={<LearnMore />} />
          <Route path="/scam-checker" element={<ScamMessageChecker />} />
          <Route path="/cyber-awareness" element={<CyberAwarenessGame />} />
          <Route path="/chatbot" element={<CyberSecurityChatbot />} />
          <Route path="/digital-safety-quiz" element={<DigitalSafetyQuiz />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
