import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { LoginUser } from "../store/slice/userSlice";

import { loginApi } from "../api/Auth";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error, } = useSelector((state) => state.users);

  const [userName, setUserName] = useState("Admin");
  const [password, setPassword] = useState("Admin");

  //  const [userName, setUserName] = useState("Akshay");
  // const [password, setPassword] = useState("Akshay");

    // "username": "Akshay",
    // "password":"Akshay"

  const handleLogin = async (e) => {
    e.preventDefault();
    dispatch(LoginUser(userName, password));
    // try {
    //   const response = await loginApi(userName, password);

    //   console.log(response)
    // } catch (error) {
    //   console.log(error)
    // }
    
    
  };

  useEffect(() => {
    if (user && !loading && !error) {
      navigate("/home", { replace: true });
    }
  }, [user, loading, error, navigate]);
  console.log(user)

  return (
    <div className="flex items-center justify-center h-[calc(100vh-48px)] bg-gradient-to-br from-amber-100 to-amber-300">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Login in
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">Username</label>
            <input
              type="text"
              required
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter username"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
