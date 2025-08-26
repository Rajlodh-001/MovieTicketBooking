
import { createSlice } from "@reduxjs/toolkit";
import { getMovies } from "../../../api/";

const movieSlice = createSlice({
  name: "movies",
  initialState: { data: [], loading: false, error: "" },
  reducers: {
    fetchMoviesStart: (state) => { state.loading = true; state.error = ""; },
    fetchMoviesSuccess: (state, action) => { state.loading = false; state.data = action.payload; },
    fetchMoviesError: (state, action) => { state.loading = false; state.error = action.payload; },
  },
});

export const { fetchMoviesStart, fetchMoviesSuccess, fetchMoviesError } = movieSlice.actions;

export const fetchMovies = (skip, limit) => async (dispatch) => {
  try {
    dispatch(fetchMoviesStart());
    const data = await getMovies(skip, limit);
    dispatch(fetchMoviesSuccess(data));
  } catch (err) {
    dispatch(fetchMoviesError(err?.response?.data?.message || "Failed to fetch movies"));
  }
};

export default movieSlice.reducer;
