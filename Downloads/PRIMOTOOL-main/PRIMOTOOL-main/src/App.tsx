import { Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import { AdminLayout } from "./components/admin/AdminLayout";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";
import { JobsManagement } from "./components/admin/JobsManagement";
import { FieldsManagement } from "./components/admin/FieldsManagement";
import { Analytics } from "./components/admin/Analytics";
import { AnimatedBackground } from "./components/ui/animated-background";
import { Navbar } from "./components/ui/navbar";
import { themeManager } from "./lib/theme-manager";
import { ThemeId } from "./types/theme";
import "./lib/test-connection";
import "./lib/test-admin-integration";
import "./lib/admin-flow-test";
import "./lib/delete-test";
import "./lib/quick-test";
import "./lib/database-test";

function App() {
  useEffect(() => {
    // Initialize theme system and apply Vibrant Cool theme
    themeManager.initializeTheme();
    themeManager.setTheme(ThemeId.VIBRANT_COOL);
  }, []);

  return (
    <AnimatedBackground>
      <Navbar />
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen pt-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      }>
        <div className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminLayout><JobsManagement /></AdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/fields" element={
              <ProtectedRoute>
                <AdminLayout><FieldsManagement /></AdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/analytics" element={
              <ProtectedRoute>
                <AdminLayout><Analytics /></AdminLayout>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Suspense>
    </AnimatedBackground>
  );
}

export default App;
