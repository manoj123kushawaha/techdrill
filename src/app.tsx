import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Tracking from "@/pages/tracking";
import ProviderProfile from "@/pages/profile";
import Dashboard from "@/pages/dashboard";
import ProviderDashboard from "@/pages/provider-dashboard";
import PhotoEditor from "@/pages/photo-editor";
import Chat from "@/pages/chat";
import Payment from "@/pages/payment";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tracking" component={Tracking} />
      <Route path="/profile/:id" component={ProviderProfile} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/provider-dashboard" component={ProviderDashboard} />
      <Route path="/photo-editor" component={PhotoEditor} />
      <Route path="/chat" component={Chat} />
      <Route path="/payment" component={Payment} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;