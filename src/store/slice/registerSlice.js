import { createSlice } from "@reduxjs/toolkit";
import { registerApi } from "../../api/Auth";

const initialState = {
  user: null,
  loading: false,
  error: "",
};

const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    registerStart: (state) => {
      state.loading = true;
      state.error = "";
    },
    registerSuccess: (state, action) => {
      state.user = action.payload;
      state.loading = false;
      state.error = "";
      // localStorage.setItem("user", JSON.stringify(action.payload));
    },
    registerError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});


export const { registerStart, registerSuccess, registerError } =
  registerSlice.actions;

export const RegisterUser =
  (userName, email, password) => async (dispatch) => {
    try {
      dispatch(registerStart());
      const response = await registerApi(userName, email, password);
      dispatch(registerSuccess(response?.message));
    } catch (err) {
      dispatch(
        registerError(err?.response?.data?.message || "registration faile")
      );
    }
  };

export default registerSlice.reducer;
