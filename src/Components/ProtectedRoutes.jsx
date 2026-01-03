import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const role = window.localStorage.getItem("role");
  return role === "user" ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
