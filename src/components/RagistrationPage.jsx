
import { useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import axiosBase from "../api/axios";

import { registerApi } from "../api/Auth";

const RagistrationPage = () => {
    // const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/";
    console.log(from)


    const [userName, setUserNAme] = useState("Admin1");
    const [email, setEmail] = useState("dummy2@gmail.com");

    const [password, setPassword] = useState("Admin1");

    const handleLogin = (e) => {
        e.preventDefault();

        // const registerApi = async (userName, email, password) => {
        //     const response = await axiosBase.post("/user/login", {
        //         "username": userName,
        //         "email": email,
        //         "password": password
        //     });
        //     return response.data;
        // };
        const data1=  registerApi(userName,email, password)
        console.log(data1)


        // console.log(loginApi("Admin", "Admin"))
        // const data =loginApi("Admin", "Admin");

        // dispatch(login(userCred));

        // navigate("/dashboard");


        // if (!result.success) {
        //     alert(result.message);
        //     return;
        // }

        navigate(from, { replace: true });
    };
    console.log(from)
    return (
        <div className="flex items-center justify-center h-[calc(100vh-48px)] bg-gradient-to-br from-amber-100 to-amber-300">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    Registration Page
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
                            placeholder="userName"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Email</label>
                        <input
                            type="text"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            placeholder="email"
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
                            placeholder="password"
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

export default RagistrationPage;
