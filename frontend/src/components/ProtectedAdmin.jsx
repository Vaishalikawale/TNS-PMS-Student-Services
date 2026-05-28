import { Navigate } from "react-router-dom";

function ProtectedAdmin({ children }) {
  const isAdmin = localStorage.getItem("adminLogin");

  if (isAdmin !== "true") {
    return <Navigate to="/admin-login" />;
  }

  return children;
}

export default ProtectedAdmin;