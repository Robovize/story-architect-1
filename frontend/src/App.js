import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { StoryProvider } from "@/context/StoryContext";
import LandingPage from "@/pages/LandingPage";
import WorkbenchPage from "@/pages/WorkbenchPage";

function App() {
  return (
    <StoryProvider>
      <div className="min-h-screen bg-background">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/workbench" element={<WorkbenchPage />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="bottom-right" />
      </div>
    </StoryProvider>
  );
}

export default App;
