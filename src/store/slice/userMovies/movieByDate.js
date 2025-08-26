import { createSlice } from "@reduxjs/toolkit";
import { getMoviesByDate } from "../../../api/userMovies";

const movieByDateSlice = createSlice({
  name: "moviesByDate",
  initialState: { data: [], loading: false, error: "" },
  reducers: {
    fetchMoviesByDateStart: (state) => { state.loading = true; state.error = ""; },
    fetchMoviesByDateSuccess: (state, action) => { state.loading = false; state.data = action.payload; },
    fetchMoviesByDateError: (state, action) => { state.loading = false; state.error = action.payload; },
  },
});

export const { fetchMoviesByDateStart, fetchMoviesByDateSuccess, fetchMoviesByDateError } = movieByDateSlice.actions;

export const fetchMoviesByDate = (date) => async (dispatch) => {
  try {
    dispatch(fetchMoviesByDateStart());
    const data = await getMoviesByDate(date);
    dispatch(fetchMoviesByDateSuccess(data));
  } catch (err) {
    dispatch(fetchMoviesByDateError(err?.response?.data?.message || "Failed to fetch movies by date"));
  }
};

export default movieByDateSlice.reducer;
