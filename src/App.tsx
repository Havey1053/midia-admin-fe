/* eslint-disable react/prop-types */
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/layout/header/Navbar";
import Login from "./components/auth/Login";
import { Data } from "./store/Data";
import { ReactNode, useEffect } from "react";
import { ThemeProvider } from "./store/ThemeContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

interface PublicRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { currentUser } = Data();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};

const PublicRoute = ({ children }: PublicRouteProps) => {
  const { currentUser } = Data();
  const location = useLocation();

  if (currentUser) {
    return <Navigate to={location.state?.from || "/users"} replace />;
  }

  return <>{children}</>;
};

// Dashboard layout wrapper - renders navbar and children content
const DashboardLayout = () => {
  return <Navbar />;
};

const App = () => {
  const initializeAuth = Data((state) => state.initializeAuth);
  
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Navigate to="/users" replace />
              </ProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/roles"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              <ProtectedRoute>
                <Navigate to="/users" replace />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App; 