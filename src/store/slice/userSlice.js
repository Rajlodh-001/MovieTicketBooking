import { createSlice } from "@reduxjs/toolkit";
import { loginApi } from "../../api/Auth";


const storedUser = JSON.parse(localStorage.getItem("userData")) || null;

const initialState = {
  user: storedUser,
  loading: false,
  error: "",
  userlogoutRes:null,
};

const userSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userStart: (state) => {
      state.loading = true;
      state.error = "";
    },
    userSuccess: (state, action) => {
      state.user = action.payload;
      state.loading = false;
      state.error = "";
      localStorage.setItem("userData", JSON.stringify(action.payload));
    },
    removeUser: (state) => {
      state.user = null;
      state.loading = false;
      state.error = "";
      localStorage.removeItem("userData");
    },
    userRemoveSuccess:(state,action)=>{
      state.userlogoutRes=action.payload;
    },
    userError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { userStart, userSuccess, removeUser,userRemoveSuccess, userError } =
  userSlice.actions;


export const LoginUser = (userName, password) => async (dispatch) => {
  try {
    dispatch(userStart());
    const response = await loginApi(userName, password);
    dispatch(userSuccess(response?.data)); 
  } catch (err) {
    dispatch(
      userError(err?.response?.data?.message || "login fail")
    );
  }
};

export const LogoutUser = () => async (dispatch) => {
  try {
    dispatch(userStart());
    const response = await logoutApi();
    console.log(response)
    dispatch(userRemoveSuccess(response?.data)); 
    dispatch(removeUser());
  } catch (err) {
    dispatch(
      userError(err?.response?.data?.message || "logout fail")
    );
  }
};



export default userSlice.reducer;
