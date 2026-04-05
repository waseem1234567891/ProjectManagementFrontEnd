import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";
import Unauthorized from "./pages/Unauthorized";
import Profile from "./pages/Profile";
import Layout from "./components/Layout";
import ResetPassword from "./pages/ResetPassword";
import WorkspacePage from "./pages/workspace/WorkspacePage"; // ✅ import workspace page
import SprintBoard from "./pages/workspace/SprintBoard";
import { RefreshProvider } from './context/RefreshContext';

function App() {
  return (
    <AuthProvider>
      <RefreshProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected Layout (menu stays visible) */}
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />

            {/* Workspace Page */}
            <Route path="/workspace/:id" element={<WorkspacePage />} />
          </Route>

          {/* Admin Route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route
  path="/workspace/:workspaceId/sprint/:sprintId"
  element={<SprintBoard />}
/>
        </Routes>
      </BrowserRouter>
      </RefreshProvider>
    </AuthProvider>
  );
}

export default App;
