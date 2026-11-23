import { Navigate } from "react-router-dom";
function ProtectedRoute({ login, children }) {

   if (!login) {
    return <Navigate to="/signin" />;
  }
  return children;

}

export default ProtectedRoute;