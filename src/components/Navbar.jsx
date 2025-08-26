import { NavLink, useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate();
  // const user = getLogin();
  const user=false;

  const handleLogout = () => {
    // clearLogin();
    navigate("/login", { replace: true });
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
            to="/movies"
            className={({ isActive }) =>
              `cursor-pointer transition ${
                isActive ? "text-yellow-300 font-semibold border-b-2 border-yellow-300" : "hover:text-yellow-300"
              }`
            }
          >
            Movies
          </NavLink>
        </li>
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
          {user ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition"
            >
              Login
            </button>
          )}
        </li>
      </ul>

      
    </nav>
  );
};

export default Navbar;
