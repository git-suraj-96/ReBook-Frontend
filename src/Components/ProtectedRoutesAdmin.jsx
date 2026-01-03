import { Navigate } from "react-router-dom";

const ProtectedRouteAdmin = ({ children }) => {
  const role = window.localStorage.getItem("role");
  return role === "admin" ? children : <Navigate to="/login" replace />;
};

export default ProtectedRouteAdmin;
