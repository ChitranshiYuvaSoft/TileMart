import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectRoute = () => {
  const token = localStorage.getItem("token");

    console.log("token", token)
  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectRoute;
