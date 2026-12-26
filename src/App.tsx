import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import NavigationEnhancer from "@/components/feature/NavigationEnhancer";
import RouteSeo from "@/components/feature/RouteSeo";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AppRoutes } from "@/router";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter basename={__BASE_PATH__}>
        <NavigationEnhancer />
        <RouteSeo />
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            <Toaster />
            <AppRoutes />
          </TooltipProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;