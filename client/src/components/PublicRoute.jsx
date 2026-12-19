
import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import LoadingPage from "./LoadingPage";

export default function PublicRoute({ children }) {
  const { auth, loading } = useAuth();

  if (loading) {
    return <LoadingPage />;
  }

  if (auth?.accessToken) {
    return <Navigate to="/" replace />;
  }

  return children;
}
