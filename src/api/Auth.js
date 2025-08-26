import axiosBase from "./axios";


export const loginApi = async (userName, password) => {
  const response = await axiosBase.post("/api/user/login", {
    username: userName,
    password: password,
  });
  return response.data;
};


export const registerApi = async (userName, email, password) => {
  const response = await axiosBase.post("/api/user/register", {
    username: userName,
    email: email,
    password: password,
  });
  return response.data;
};


export const logoutApi = async () => {
  const response = await axiosBase.get("/api/user/logout");
  return response.data;
};
