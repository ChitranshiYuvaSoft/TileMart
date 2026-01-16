import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const token = localStorage.getItem("token");

  // If user is authenticated, redirect to billing (or dashboard)
  // If not authenticated, allow access to public routes
  return token ? <Navigate to="/billing" replace /> : <Outlet />;
};

export default PublicRoute;
