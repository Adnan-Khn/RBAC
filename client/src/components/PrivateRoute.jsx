import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import LoadingPage from "./LoadingPage";

export default function PrivateRoute({ children, allowedRoles }) {
  const { auth, loading } = useAuth();

  if (loading) {
    return <LoadingPage />;
  }

  if (!auth?.accessToken) {
    return <Navigate to="/login" replace />;
  }

  const userRole = auth.user?.role;

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  return typeof children === "function"
    ? children(auth)
    : children;
}
