import { createSlice } from "@reduxjs/toolkit";
import { getAdminMovies } from "../../api/adminMovies";

const initialState = {
  data: [],
  loading: false,
  error: "",
};

const adminMovieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    fetchMoviesStart: (state) => {
      state.loading = true;
      state.error = "";
    },
    fetchMoviesSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload?.data;
    },
    fetchMoviesError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearMovies: (state) => {
      state.data = [];
      state.loading = false;
      state.error = "";
    },
  },
});

export const {
  fetchMoviesStart,
  fetchMoviesSuccess,
  fetchMoviesError,
  clearMovies,
} = adminMovieSlice.actions;

export const fetchAdminMovies = (skip, limit) => async (dispatch) => {
  try {
    dispatch(fetchMoviesStart());
    const data = await getAdminMovies(skip, limit);
    dispatch(fetchMoviesSuccess(data?.data));
  } catch (err) {
    dispatch(
      fetchMoviesError(err?.response?.data?.message || "fail to fetch movie")
    );
  }
};

export default adminMovieSlice.reducer;
