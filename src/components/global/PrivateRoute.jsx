import { Navigate } from "react-router-dom";
import Home from "../Home";

const PrivateRoute = () => {
  const token = sessionStorage.getItem("token");

  return token ? <Home /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
