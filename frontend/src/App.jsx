import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ScrollToTop from "./components/common/ScrollToTop";

// Public pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Protected pages
import Dashboard from "./pages/Dashboard";
import ReportHistory from "./pages/ReportHistory";
import ReportDetails from "./pages/ReportDetails";
import ProcessingView from "./pages/ProcessingView";
import ExtractionReview from "./pages/ExtractionReview";
import ReportChat from "./pages/ReportChat";
import UploadReport from "./pages/UploadReport";
import Trends from "./pages/Trends";
import Settings from "./pages/Settings";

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
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
