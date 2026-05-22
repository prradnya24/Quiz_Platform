import { Navigate } from "react-router-dom";
import { getToken } from "../utils/auth";
import Navigation from "./Navigation";

function ProtectedRoute({ children }) {
    const token = getToken();
    if (!token) return <Navigate to="/login" />;
    return <Navigation>{children}</Navigation>;
}

export default ProtectedRoute;