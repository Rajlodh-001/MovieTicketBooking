
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useSelector } from "react-redux";
const RequiredAuth = ({ allowedRoles }) => {
  const { user, loading, error } = useSelector((state) => state.users);
  const location = useLocation();

  // const user ="raj";
  // const user ={
  //   name:"Raj",
  //   role:"admin",
  // }
  const storedUser = JSON.parse(localStorage.getItem("userData")) || null;
  console.log(storedUser?.role)

  if (!storedUser?.username) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(storedUser?.role)) {
   
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default RequiredAuth;


