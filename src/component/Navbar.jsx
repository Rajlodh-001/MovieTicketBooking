import { NavLink, useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { LogoutUser } from "../store/slice/userSlice";
import { logoutApi } from "../api/Auth";
import { useEffect } from "react";
import { removeUser } from "../store/slice/userSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch=useDispatch();
  const { user, loading, error,userlogoutRes } = useSelector((state) => state.users);

  const storedUser = JSON.parse(localStorage.getItem("userData")) || null;
  // console.log(storedUser)
  
  // console.log(user)
  useEffect(()=>{

    const login= storedUser
  },[])

  const handleLogout = async ()  => {
    
    //  dispatch(LogoutUser())
    try {
      const response = await logoutApi();
      
      localStorage.removeItem("userData");
      console.log(response)
      console.log("try",storedUser.username)
      dispatch(removeUser());
    } catch (error) {
      console.log(error)
    }
    navigate("/login", { replace: true });
    // console.log(userlogoutRes)
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 shadow-md">
      <ul className="flex space-x-6 items-center">
    
        <li>
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `cursor-pointer transition ${
                isActive ? "text-yellow-300 font-semibold border-b-2 border-yellow-300" : "hover:text-yellow-300"
              }`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/usemovie"
            className={({ isActive }) =>
              `cursor-pointer transition ${
                isActive ? "text-yellow-300 font-semibold border-b-2 border-yellow-300" : "hover:text-yellow-300"
              }`
            }
          >
            UserMovie
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/adminmovie"
            className={({ isActive }) =>
              `cursor-pointer transition ${
                isActive ? "text-yellow-300 font-semibold border-b-2 border-yellow-300" : "hover:text-yellow-300"
              }`
            }
          >
            Admin  Movie
          </NavLink>
        </li>
        {/* adminmovie */}
        <li>
          <NavLink
            to="/adminmovies"
            className={({ isActive }) =>
              `cursor-pointer transition ${
                isActive ? "text-yellow-300 font-semibold border-b-2 border-yellow-300" : "hover:text-yellow-300"
              }`
            }
          >
            Admin MOvies
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `cursor-pointer transition ${
                isActive ? "text-yellow-300 font-semibold border-b-2 border-yellow-300" : "hover:text-yellow-300"
              }`
            }
          >
            Admin
          </NavLink>
        </li>
   

        
        <li className="ml-auto">
          {storedUser ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
            >
              Logout
            </button>
          ) : (
            <>
            <button
              onClick={() => navigate("/registration")}
              className="bg-green-500 hover:bg-green-600 mr-3 text-white px-4 py-2 rounded-md transition"
            >
              Register
            </button>
            <button
              onClick={() => navigate("/login")}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition"
            >
              Login
            </button>
              </>
          )}
        </li>
      </ul>

      
    </nav>
  );
};

export default Navbar;
