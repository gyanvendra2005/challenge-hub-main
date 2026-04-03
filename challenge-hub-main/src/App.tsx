import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Index from "./pages/Index.tsx";
import Problems from "./pages/Problems.tsx";
import ProblemDetail from "./pages/ProblemDetail.tsx";
import NotFound from "./pages/NotFound.tsx";
import { Auth0Provider } from "@auth0/auth0-react";
import Signup from "./pages/Signup.tsx";
import Signin from "./pages/Signin.tsx";
import Profile from "./pages/Profile.tsx";
import CSFundamentalsPage from "./pages/CsFundamentals.tsx";
import OOPSPage from "./pages/OOPsPage.tsx";
import DBMSPage from "./pages/DBMS.page.tsx";
import ResumeBuilder from "./pages/ResumeBuilder.tsx";

const queryClient = new QueryClient();

const App = () => (
    <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/problem/:id" element={<ProblemDetail />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/signup" element={<Signup />} /> 
          <Route path="/signin" element={<Signin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cs-fundamentals" element={<CSFundamentalsPage />}/>
          <Route path="/cs-fundamentals/oops" element={<OOPSPage />} />
          <Route path="/cs-fundamentals/dbms" element={<DBMSPage />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
        </Routes>
      </BrowserRouter>  
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
