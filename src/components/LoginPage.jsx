
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import axiosBase from "../api/axios";
// import { loginApi } from "../api/Auth";
import { LoginUser } from "../store/slice/userSlice";

const LoginPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const { user, loading, error } = useSelector((state) => state.users);

    const from = location.state?.from?.pathname || "/";
    // console.log(from)



    const [userName, setUserNAme] = useState("Admin");
    // const [email, setEmail] = useState("RajLodh12345@gmail.com");
    const [data, setData] = useState();

    const [password, setPassword] = useState("Admin");

    const handleLogin = (e) => {
        e.preventDefault();

        // const userCred = { name: email, role: "user" };
        // const userCred = { name: email, password: password };

        // const loginApi = async (userName, password) => {
        //     const response = await axiosBase.post("/user/login", {
        //         "username": userName,
        //         "password": password
        //     });
        //     return (response.data)
        // };
        // loginApi(userName, password)
        // setData(loginApi)


        // console.log(loginApi("Admin", "Admin"))
        // const data =loginApi("Admin", "Admin");

        dispatch(LoginUser("Admin", "Admin"));

        // navigate("/dashboard");


        if (error) {
            alert(error);
            return;
        }

        navigate(from, { replace: true });
    };
    console.log(user)
    console.log(error)
    return (
        <div className="flex items-center justify-center h-[calc(100vh-48px)] bg-gradient-to-br from-amber-100 to-amber-300">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    Login in
                </h2>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-1">Email</label>
                        <input
                            type="text"
                            required
                            value={userName}
                            onChange={(e) => setUserNAme(e.target.value)}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            placeholder="you@example.com"
                        />
                    </div>
                    {/* <div>
                        <label className="block text-gray-700 mb-1">Email</label>
                        <input
                            type="text"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            placeholder="you@example.com"
                        />
                    </div> */}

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
                        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
