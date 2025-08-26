import { createSlice } from "@reduxjs/toolkit";
import { getMovieDetails } from "../../../api/userMovies";

const movieDetailSlice = createSlice({
  name: "movieDetails",
  initialState: { data: null, total: 0, loading: false, error: "" },
  reducers: {
    fetchMovieDetailStart: (state) => { state.loading = true; state.error = ""; },
    fetchMovieDetailSuccess: (state, action) => { state.loading = false; state.data = action.payload.movie; state.total = action.payload.total || 0; },
    fetchMovieDetailError: (state, action) => { state.loading = false; state.error = action.payload; },
  },
});

export const { fetchMovieDetailStart, fetchMovieDetailSuccess, fetchMovieDetailError } = movieDetailSlice.actions;

export const fetchMovieDetail = (id) => async (dispatch) => {
  try {
    dispatch(fetchMovieDetailStart());
    const data = await getMovieDetails(id);
    dispatch(fetchMovieDetailSuccess(data));
  } catch (err) {
    dispatch(fetchMovieDetailError(err?.response?.data?.message || "failed get detail"));
  }
};

export default movieDetailSlice.reducer;
