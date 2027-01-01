import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Box, CircularProgress, Typography } from "@mui/material";
import { HeartPulse } from "lucide-react";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ScrollToTop from "./components/common/ScrollToTop";
import { tokens } from "/theme";

// Eager public entry for instant first paint
import LandingPage from "./pages/LandingPage";

// Lazy-loaded routes for crisp SaaS code-splitting
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ReportHistory = lazy(() => import("./pages/ReportHistory"));
const ReportDetails = lazy(() => import("./pages/ReportDetails"));
const ProcessingView = lazy(() => import("./pages/ProcessingView"));
const ExtractionReview = lazy(() => import("./pages/ExtractionReview"));
const ReportChat = lazy(() => import("./pages/ReportChat"));
const UploadReport = lazy(() => import("./pages/UploadReport"));
const Trends = lazy(() => import("./pages/Trends"));
const Settings = lazy(() => import("./pages/Settings"));

function RouteLoader() {
  return (
    <Box
      sx={{
        minHeight: "65vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <Box sx={{ position: "relative", display: "grid", placeItems: "center" }}>
        <CircularProgress size={48} thickness={2.5} sx={{ color: tokens.teal }} />
        <Box sx={{ position: "absolute", color: tokens.navyDeep, display: "grid", placeItems: "center" }}>
          <HeartPulse size={20} />
        </Box>
      </Box>
      <Typography variant="body2" sx={{ color: tokens.inkSoft, fontWeight: 500 }}>
        Loading MediLens…
      </Typography>
    </Box>
  );
}

// Backwards-compatible redirect for backends that return /oauth-success?token=...
function OAuthSuccessRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/login${search}`} replace />;
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AuthProvider>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              {/* Public pages */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/oauth-success" element={<OAuthSuccessRedirect />} />

              {/* Protected pages */}
              <Route element={<ProtectedRoute />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/upload" element={<UploadReport />} />
                  <Route path="/processing" element={<ProcessingView />} />
                  <Route path="/reports/:id/processing" element={<ProcessingView />} />
                  <Route path="/trends" element={<Trends />} />
                  <Route path="/reports" element={<ReportHistory />} />
                  <Route path="/reports/:id" element={<ReportDetails />} />
                  <Route path="/reports/:id/review" element={<ExtractionReview />} />
                  <Route path="/chat" element={<ReportChat />} />
                  <Route path="/reports/:id/chat" element={<ReportChat />} />
                  <Route path="/settings" element={<Settings />} />
                </Route>
              </Route>

              {/* Unknown URLs */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
